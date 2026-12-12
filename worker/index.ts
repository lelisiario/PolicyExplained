// Cloudflare Worker entry point.
// Handles /api/* routes and hands every other request to the static React build in ./dist.
// (The old functions/ folder only works on Cloudflare *Pages*; this site deploys as a *Worker*,
// so those files were never deployed and /api/bills returned 404.)
import type { D1Database, Fetcher, ExecutionContext, ScheduledController } from '@cloudflare/workers-types';

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  CONGRESS_API_KEY?: string; // add as a Secret in the Cloudflare dashboard, never in code
  SYNC_TOKEN?: string; // optional Secret; lets you trigger /api/sync by hand
}

const json = (body: unknown, status = 200, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
  });

async function ensureSchema(env: Env) {
  await env.DB.prepare(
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
  ).run();
}

// Pulls the latest bills from Congress.gov and saves them to D1.
async function syncBills(env: Env, limit = 50): Promise<number> {
  const apiKey = env.CONGRESS_API_KEY;
  if (!apiKey) throw new Error('Missing CONGRESS_API_KEY secret');

  const url = new URL('https://api.congress.gov/v3/bill');
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', String(limit));

  // Send the key as a header so it never shows up in URLs or logs.
  const res = await fetch(url.toString(), {
    headers: { 'X-Api-Key': apiKey, Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Congress.gov API returned status ${res.status}`);
  }

  const data: any = await res.json();
  const rawBills: any[] = data.bills ?? [];
  await ensureSchema(env);

  const today = new Date().toISOString().split('T')[0];
  const stmt = env.DB.prepare(
    `INSERT INTO bills (id, bill_number, congress, title, summary, chamber, status, introduced_date, update_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       title = excluded.title,
       summary = excluded.summary,
       status = excluded.status,
       update_date = excluded.update_date`
  );

  const statements = rawBills
    .filter((b) => b && b.type && b.number && b.congress)
    .map((b) =>
      stmt.bind(
        `${b.congress}-${String(b.type).toLowerCase()}-${b.number}`,
        `${String(b.type).toUpperCase()} ${b.number}`,
        b.congress,
        b.title || 'No title provided',
        b.latestAction?.text || 'No recent action available',
        b.originChamber || 'Unknown',
        b.latestAction?.text || 'Introduced',
        // The bill list endpoint has no introduced date; use the latest action date until we fetch details.
        b.introducedDate || b.latestAction?.actionDate || today,
        b.updateDate || today
      )
    );

  if (statements.length > 0) await env.DB.batch(statements);
  return statements.length;
}

async function getBills(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const search = url.searchParams.get('search') || '';
  const chamber = url.searchParams.get('chamber') || '';
  const status = url.searchParams.get('status') || '';

  let query = 'SELECT * FROM bills WHERE 1=1';
  const params: string[] = [];
  if (search) {
    query += ' AND (title LIKE ? OR summary LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (chamber) {
    query += ' AND chamber = ?';
    params.push(chamber);
  }
  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  query += ' ORDER BY update_date DESC LIMIT 50';

  await ensureSchema(env);
  let { results } = await env.DB.prepare(query).bind(...params).all();

  // First visit with an empty database: fill it once so the page isn't blank.
  if (results.length === 0 && !search && !chamber && !status && env.CONGRESS_API_KEY) {
    await syncBills(env);
    ({ results } = await env.DB.prepare(query).bind(...params).all());
  }

  return json({ bills: results }, 200, { 'Cache-Control': 'public, max-age=60' });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    try {
      if (pathname === '/api/bills' && request.method === 'GET') {
        return await getBills(request, env);
      }
      if (pathname === '/api/sync' && request.method === 'POST') {
        // Locked so strangers can't use up your Congress.gov request limit.
        // The 6-hour schedule below keeps bills fresh without this.
        const auth = request.headers.get('Authorization');
        if (!env.SYNC_TOKEN || auth !== `Bearer ${env.SYNC_TOKEN}`) {
          return json({ error: 'Not allowed' }, 403);
        }
        const count = await syncBills(env);
        return json({ success: true, count });
      }
      if (pathname.startsWith('/api/')) {
        return json({ error: 'Not found' }, 404);
      }
    } catch (err: any) {
      console.error(err);
      return json({ error: err?.message ?? 'Server error' }, 500);
    }

    // Everything else is the React app (with SPA fallback set in wrangler.json).
    return env.ASSETS.fetch(request as any) as unknown as Response;
  },

  // Runs on the cron schedule in wrangler.json to keep bills fresh.
  async scheduled(_controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(syncBills(env).then((n) => console.log(`Synced ${n} bills`)));
  },
};
