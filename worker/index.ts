// Cloudflare Worker entry point.
// Handles /api/* routes and hands every other request to the static React build in ./dist.
import type { D1Database, Fetcher, ExecutionContext, ScheduledController } from '@cloudflare/workers-types';

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  CONGRESS_API_KEY?: string; // add as a Secret in the Cloudflare dashboard, never in code
  SYNC_TOKEN?: string; // optional Secret; lets you trigger /api/sync by hand
}

const CONGRESS_API = 'https://api.congress.gov/v3';
const PAGE_SIZE = 20;

const STATUSES = [
  'Introduced',
  'In Committee',
  'Passed House',
  'Passed Senate',
  'Sent to President',
  'Became Law',
  'Vetoed',
];

const json = (body: unknown, status = 200, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
  });

// ---------- Database setup ----------

let schemaReady = false;

async function ensureSchema(env: Env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS bills (
        id TEXT PRIMARY KEY,
        bill_number TEXT NOT NULL,
        congress INTEGER NOT NULL,
        title TEXT NOT NULL,
        summary TEXT,
        plain_english_summary TEXT,
        chamber TEXT NOT NULL,
        status TEXT NOT NULL,
        sponsor_id TEXT,
        introduced_date TEXT,
        update_date TEXT
      )`
    ),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sync_state (key TEXT PRIMARY KEY, value TEXT)`),
  ]);

  // Columns added after the first version of the table. SQLite has no
  // "ADD COLUMN IF NOT EXISTS", so ignore the error when a column is already there.
  for (const col of ['bill_type TEXT', 'latest_action TEXT', 'latest_action_date TEXT']) {
    try {
      await env.DB.prepare(`ALTER TABLE bills ADD COLUMN ${col}`).run();
    } catch {
      /* column already exists */
    }
  }
  // Remove the sample bills from seed.sql (ids like "hr123-118"). Real bills use
  // ids like "119-hr-123", so anything else is test data that can't be opened.
  await env.DB.prepare("DELETE FROM bills WHERE id NOT GLOB '[0-9]*-[a-z]*-[0-9]*'").run();

  await env.DB.batch([
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_update ON bills(update_date)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_congress ON bills(congress)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(status)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_chamber ON bills(chamber)'),
  ]);
  schemaReady = true;
}

// ---------- Helpers ----------

// The 119th Congress runs 2025-2026, the 120th 2027-2028, and so on.
function currentCongress(now = new Date()) {
  return Math.floor((now.getUTCFullYear() - 1789) / 2) + 1;
}

// Turns Congress.gov's latest action text into a simple status people can filter by.
// It's a best guess from the wording of the latest action.
function statusFromAction(text: string | undefined): string {
  const t = (text || '').toLowerCase();
  if (/became public law|signed by president/.test(t)) return 'Became Law';
  if (/vetoed/.test(t)) return 'Vetoed';
  if (/presented to president/.test(t)) return 'Sent to President';
  if (/passed\/agreed to in senate|passed senate/.test(t)) return 'Passed Senate';
  if (/passed\/agreed to in house|passed house|on passage passed/.test(t)) return 'Passed House';
  if (/committee|referred to/.test(t)) return 'In Committee';
  return 'Introduced';
}

// Congress.gov summaries come as HTML. Keep plain text only so nothing from the
// API can run as code on the site.
function htmlToText(html: string): string {
  return html
    .replace(/<\/(p|li|h\d)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function congressGet(env: Env, path: string, params: Record<string, string> = {}) {
  const apiKey = env.CONGRESS_API_KEY;
  if (!apiKey) throw new Error('Missing CONGRESS_API_KEY secret');
  const url = new URL(`${CONGRESS_API}${path}`);
  url.searchParams.set('format', 'json');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  // Send the key as a header so it never shows up in URLs or logs.
  const res = await fetch(url.toString(), {
    headers: { 'X-Api-Key': apiKey, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Congress.gov API returned status ${res.status}`);
  return res.json() as Promise<any>;
}

// ---------- Syncing bills from Congress.gov ----------

async function saveBills(env: Env, rawBills: any[]): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const stmt = env.DB.prepare(
    `INSERT INTO bills (id, bill_number, congress, title, summary, chamber, status, introduced_date, update_date,
                        bill_type, latest_action, latest_action_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       title = excluded.title,
       summary = excluded.summary,
       status = excluded.status,
       update_date = excluded.update_date,
       bill_type = excluded.bill_type,
       latest_action = excluded.latest_action,
       latest_action_date = excluded.latest_action_date`
  );

  const statements = rawBills
    .filter((b) => b && b.type && b.number && b.congress)
    .map((b) => {
      const type = String(b.type).toLowerCase();
      const action = b.latestAction?.text || '';
      return stmt.bind(
        `${b.congress}-${type}-${b.number}`,
        `${String(b.type).toUpperCase()} ${b.number}`,
        b.congress,
        b.title || 'No title provided',
        action || 'No recent action available',
        b.originChamber || 'Unknown',
        statusFromAction(action),
        // The bill list has no introduced date; the bill's own page fetches the real one.
        b.introducedDate || b.latestAction?.actionDate || today,
        b.updateDate || today,
        type,
        action,
        b.latestAction?.actionDate || null
      );
    });

  if (statements.length > 0) await env.DB.batch(statements);
  return statements.length;
}

// Newest-updated bills across all of Congress.
async function syncLatest(env: Env): Promise<number> {
  await ensureSchema(env);
  const data = await congressGet(env, '/bill', { limit: '250', sort: 'updateDate desc' });
  return saveBills(env, data.bills ?? []);
}

// Works back through the current Congress 250 bills at a time, so search
// covers more than the newest bills. Picks up where it left off each run.
async function syncBackfill(env: Env): Promise<number> {
  await ensureSchema(env);
  const congress = currentCongress();
  const key = `backfill_offset_${congress}`;
  const row = await env.DB.prepare('SELECT value FROM sync_state WHERE key = ?').bind(key).first<{ value: string }>();
  if (row?.value === 'done') return 0;
  const offset = Number(row?.value || 0);

  const data = await congressGet(env, `/bill/${congress}`, {
    limit: '250',
    offset: String(offset),
    sort: 'updateDate desc',
  });
  const bills: any[] = data.bills ?? [];
  const saved = await saveBills(env, bills);
  const next = bills.length < 250 ? 'done' : String(offset + bills.length);
  await env.DB.prepare(
    'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  )
    .bind(key, next)
    .run();
  return saved;
}

async function syncAll(env: Env) {
  const latest = await syncLatest(env);
  const older = await syncBackfill(env);
  return { latest, older };
}

// ---------- API routes ----------

const SORTS: Record<string, string> = {
  updated: 'update_date DESC',
  introduced: 'introduced_date DESC',
};

async function getBills(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const search = (url.searchParams.get('search') || '').trim();
  const chamber = url.searchParams.get('chamber') || '';
  const status = url.searchParams.get('status') || '';
  const congress = url.searchParams.get('congress') || '';
  const sort = SORTS[url.searchParams.get('sort') || ''] || SORTS.updated;
  const page = Math.max(1, Math.floor(Number(url.searchParams.get('page')) || 1));

  let where = ' WHERE 1=1';
  const params: (string | number)[] = [];
  if (search) {
    // Match words in the title or latest action, or a bill number typed any
    // way ("H.R. 1234", "hr1234", "HR 1234").
    const compact = search.replace(/[\s.]/g, '').toLowerCase();
    where += ` AND (title LIKE ? OR latest_action LIKE ? OR LOWER(REPLACE(REPLACE(bill_number, ' ', ''), '.', '')) = ?)`;
    params.push(`%${search}%`, `%${search}%`, compact);
  }
  if (chamber) {
    where += ' AND chamber = ?';
    params.push(chamber);
  }
  if (status) {
    where += ' AND status = ?';
    params.push(status);
  }
  if (congress) {
    where += ' AND congress = ?';
    params.push(Number(congress));
  }

  await ensureSchema(env);
  const countRow = await env.DB.prepare(`SELECT COUNT(*) AS total FROM bills${where}`)
    .bind(...params)
    .first<{ total: number }>();
  let total = countRow?.total ?? 0;

  // First visit with an empty database: fill it once so the page isn't blank.
  if (total === 0 && !search && !chamber && !status && !congress && env.CONGRESS_API_KEY) {
    await syncLatest(env);
    total = (await env.DB.prepare('SELECT COUNT(*) AS total FROM bills').first<{ total: number }>())?.total ?? 0;
  }

  const { results } = await env.DB.prepare(`SELECT * FROM bills${where} ORDER BY ${sort} LIMIT ? OFFSET ?`)
    .bind(...params, PAGE_SIZE, (page - 1) * PAGE_SIZE)
    .all();

  return json({ bills: results, total, page, pageSize: PAGE_SIZE }, 200, { 'Cache-Control': 'public, max-age=60' });
}

async function getFilters(env: Env): Promise<Response> {
  await ensureSchema(env);
  const { results } = await env.DB.prepare('SELECT DISTINCT congress FROM bills ORDER BY congress DESC').all<{
    congress: number;
  }>();
  return json(
    { congresses: results.map((r) => r.congress), statuses: STATUSES, chambers: ['House', 'Senate'] },
    200,
    { 'Cache-Control': 'public, max-age=300' }
  );
}

// One bill, with details fetched live from Congress.gov (sponsor, summary, etc.).
async function getBill(id: string, env: Env, ctx: ExecutionContext, request: Request): Promise<Response> {
  const match = /^(\d+)-([a-z]+)-(\d+)$/.exec(id);
  if (!match) return json({ error: 'Not found' }, 404);
  const [, congress, type, number] = match;

  // Reuse a recent answer so we don't call Congress.gov on every visit.
  const cache = (globalThis as any).caches?.default as Cache | undefined;
  const cached = cache ? await cache.match(request) : undefined;
  if (cached) return cached;

  await ensureSchema(env);
  const row = await env.DB.prepare('SELECT * FROM bills WHERE id = ?').bind(id).first<any>();

  let details: any = null;
  let summary: { text: string; date: string; label: string } | null = null;
  if (env.CONGRESS_API_KEY) {
    try {
      const [billData, summaryData] = await Promise.all([
        congressGet(env, `/bill/${congress}/${type}/${number}`),
        congressGet(env, `/bill/${congress}/${type}/${number}/summaries`).catch(() => null),
      ]);
      details = billData?.bill ?? null;
      const summaries: any[] = summaryData?.summaries ?? [];
      const latest = summaries[summaries.length - 1];
      if (latest?.text) {
        summary = {
          text: htmlToText(latest.text),
          date: latest.actionDate || latest.updateDate || '',
          label: latest.actionDesc || '',
        };
      }
    } catch (err) {
      console.error(err);
    }
  }

  if (!row && !details) return json({ error: 'Not found' }, 404);

  const action = details?.latestAction?.text ?? row?.latest_action ?? row?.summary ?? '';
  const sponsor = details?.sponsors?.[0];
  const bill = {
    id,
    congress: Number(congress),
    bill_type: type,
    bill_number: row?.bill_number ?? `${type.toUpperCase()} ${number}`,
    title: details?.title ?? row?.title ?? '',
    chamber: details?.originChamber ?? row?.chamber ?? '',
    status: action ? statusFromAction(action) : row?.status ?? '',
    introduced_date: details?.introducedDate ?? row?.introduced_date ?? null,
    update_date: details?.updateDate ?? row?.update_date ?? null,
    latest_action: action,
    latest_action_date: details?.latestAction?.actionDate ?? row?.latest_action_date ?? null,
    policy_area: details?.policyArea?.name ?? null,
    sponsor: sponsor
      ? { name: sponsor.fullName, party: sponsor.party, state: sponsor.state, bioguide_id: sponsor.bioguideId }
      : null,
    cosponsor_count: details?.cosponsors?.count ?? null,
    official_summary: summary,
    plain_english_summary: row?.plain_english_summary ?? null,
  };

  const response = json({ bill }, 200, { 'Cache-Control': 'public, max-age=3600' });
  if (details && cache) ctx.waitUntil(cache.put(request, response.clone()));
  return response;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const { pathname } = new URL(request.url);

    try {
      if (request.method === 'GET' && pathname === '/api/bills') {
        return await getBills(request, env);
      }
      if (request.method === 'GET' && pathname === '/api/bill-filters') {
        return await getFilters(env);
      }
      const billMatch = /^\/api\/bills\/([^/]+)$/.exec(pathname);
      if (request.method === 'GET' && billMatch) {
        return await getBill(decodeURIComponent(billMatch[1]).toLowerCase(), env, ctx, request);
      }
      if (pathname === '/api/sync' && request.method === 'POST') {
        // Locked so strangers can't use up your Congress.gov request limit.
        // The hourly schedule below keeps bills fresh without this.
        const auth = request.headers.get('Authorization');
        if (!env.SYNC_TOKEN || auth !== `Bearer ${env.SYNC_TOKEN}`) {
          return json({ error: 'Not allowed' }, 403);
        }
        const counts = await syncAll(env);
        return json({ success: true, ...counts });
      }
      if (pathname.startsWith('/api/')) {
        return json({ error: 'Not found' }, 404);
      }
    } catch (err: any) {
      console.error(err);
      return json({ error: 'Something went wrong on our end.' }, 500);
    }

    // Everything else is the React app (with SPA fallback set in wrangler.json).
    return env.ASSETS.fetch(request as any) as unknown as Response;
  },

  // Runs on the cron schedule in wrangler.json: refreshes the newest bills and
  // adds 250 older ones from the current Congress each time.
  async scheduled(_controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(
      syncAll(env).then((n) => console.log(`Synced ${n.latest} recent and ${n.older} older bills`))
    );
  },
};
