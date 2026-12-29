// Cloudflare Worker entry point.
// Handles /api/* routes and /sitemap.xml, and hands every other request to the static React build in ./dist.
import type { Ai, D1Database, Fetcher, ExecutionContext, RateLimit, ScheduledController } from '@cloudflare/workers-types';

import { cleanBillId, mayDo, openByNow, withinLimit } from './limits';
import { getNews, pruneNews, refreshStalestFeed } from './news';
import { getSitemap, isCrawler } from './sitemap';
import {
  ExplainerDeps,
  PLAIN_NEURONS_ESTIMATE,
  ensureExplainerSchema,
  fingerprint,
  flatten,
  plainSource,
  makePlain,
  makeSides,
  readSides,
  reportUrl,
  saveOfficialSummary,
  sidesNeeded,
  unflatten,
} from './explainers';

interface Env {
  DB: D1Database;
  AI?: Ai; // Cloudflare Workers AI, used to translate bills (see "Translations" below)
  ASSETS: Fetcher;
  CONGRESS_API_KEY?: string; // add as a Secret in the Cloudflare dashboard, never in code
  SYNC_TOKEN?: string; // optional Secret; lets you trigger /api/sync by hand
  FIREBASE_PROJECT_ID?: string; // defaults to "policy-explained" (from src/firebase.ts)
  // Secret: the site owner's sign-in email (or account ID). Only that account
  // can open the translation usage page at /usage.
  OWNER_EMAIL?: string;
  // The question assistant, a separate Python Worker (see assistant/README.md),
  // reached through a service binding. The chat button stays hidden until
  // this binding is added.
  ASSISTANT?: Fetcher;
  // Free Cloudflare rate limit: a short pause for anyone sending many
  // questions in a minute.
  ASSISTANT_LIMITER?: RateLimit;
  // The same kind of limit for the rest of the site (see limits.ts).
  API_LIMITER?: RateLimit;
  COSTLY_LIMITER?: RateLimit;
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
let lastNewsNudge = 0;
let schemaRetryAt = 0;

// Raise this number whenever setUpSchema changes, so the next run applies the change.
const SCHEMA_VERSION = '1';

// Set up tables and indexes. The full setup reads every bill (the sample-bill
// cleanup), and the site starts fresh Worker instances many times a day, so it
// only runs when sync_state shows an older SCHEMA_VERSION; otherwise this costs
// one row read per instance. If the database refuses (for example after the free
// plan's daily write limit is reached), log it and carry on, so reading bills
// keeps working; try again in a few minutes.
async function ensureSchema(env: Env) {
  if (schemaReady || Date.now() < schemaRetryAt) return;
  try {
    const done = await env.DB.prepare("SELECT value FROM sync_state WHERE key = 'schema_version'")
      .first<{ value: string }>()
      .catch(() => null); // No sync_state table yet on a brand-new database.
    if (done?.value !== SCHEMA_VERSION) {
      await setUpSchema(env);
      await setState(env, 'schema_version', SCHEMA_VERSION);
    }
    schemaReady = true;
  } catch (err) {
    console.error('Schema setup failed, will retry:', err);
    schemaRetryAt = Date.now() + 5 * 60 * 1000;
  }
}

async function setUpSchema(env: Env) {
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
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS legislators (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        state TEXT NOT NULL,
        party TEXT NOT NULL,
        chamber TEXT NOT NULL,
        image_url TEXT
      )`
    ),
  ]);

  // Columns added after the first version of the table. SQLite has no
  // "ADD COLUMN IF NOT EXISTS", so ignore the error when a column is already there.
  const newColumns: [string, string][] = [
    ['bills', 'bill_type TEXT'],
    ['bills', 'latest_action TEXT'],
    ['bills', 'latest_action_date TEXT'],
    ['bills', 'search_text TEXT'],
    ['bills', 'policy_area TEXT'],
    ['bills', 'policy_search TEXT'],
    ['legislators', 'district INTEGER'],
    ['legislators', 'is_current INTEGER DEFAULT 0'],
    ['legislators', 'update_date TEXT'],
  ];
  for (const [table, col] of newColumns) {
    try {
      await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col}`).run();
    } catch {
      /* column already exists */
    }
  }
  // Remove the sample bills from seed.sql (ids like "hr123-118"). Real bills use
  // ids like "119-hr-123", so anything else is test data that can't be opened.
  await env.DB.prepare("DELETE FROM bills WHERE id NOT GLOB '[0-9]*-[a-z]*-[0-9]*'").run();

  await env.DB.batch([
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_update ON bills(update_date)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_latest_action ON bills(COALESCE(latest_action_date, introduced_date))'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_congress ON bills(congress)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(status)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_bills_chamber ON bills(chamber)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_legislators_current ON legislators(is_current, chamber)'),
    // Committees and which bills were sent to each, for the Committee filter.
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS committees (
        code TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        chamber TEXT NOT NULL
      )`
    ),
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS bill_committees (
        committee_code TEXT NOT NULL,
        bill_id TEXT NOT NULL,
        PRIMARY KEY (committee_code, bill_id)
      ) WITHOUT ROWID`
    ),
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS tracked_items (
        user_id TEXT NOT NULL,
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, item_type, item_id)
      )`
    ),
    // Saved machine translations of each bill's title, latest action and
    // summary, one row per bill and language. The English text each was made
    // from is kept, so a bill is only translated again when its English changes.
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS bill_translations (
        bill_id TEXT NOT NULL,
        lang TEXT NOT NULL,
        source_title TEXT,
        title TEXT,
        source_action TEXT,
        latest_action TEXT,
        source_summary TEXT,
        summary TEXT,
        updated_at TEXT,
        PRIMARY KEY (bill_id, lang)
      ) WITHOUT ROWID`
    ),
    // Only a state and district, never a street address, and only when a
    // signed-in user chooses to save them for their Dashboard.
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS user_districts (
        user_id TEXT PRIMARY KEY,
        state TEXT NOT NULL,
        district INTEGER,
        updated_at TEXT NOT NULL
      )`
    ),
  ]);
}

// Indexes for the Topic and Sponsor filters. Building one writes a row for
// every bill in it (more than 57,000 for topics), so each is built only on a
// day with room for all of it below the daily stopping point, which can put
// them on different days. Checked in the first hour after the count restarts
// at midnight UTC, and only after the older Congresses have finished loading.
const FILTER_INDEXES = [
  {
    name: 'idx_bills_policy_area',
    create: 'CREATE INDEX IF NOT EXISTS idx_bills_policy_area ON bills(policy_area)',
    count: 'SELECT COUNT(*) AS n FROM bills',
  },
  {
    name: 'idx_bills_sponsor',
    create: 'CREATE INDEX IF NOT EXISTS idx_bills_sponsor ON bills(sponsor_id) WHERE sponsor_id IS NOT NULL',
    count: 'SELECT COUNT(sponsor_id) AS n FROM bills',
  },
];

async function ensureFilterIndexes(env: Env) {
  if ((await getState(env, 'filter_indexes')) === '2') return;
  if (new Date().getUTCHours() !== 0 || !(await olderCongressesLoaded(env))) return;
  for (const index of FILTER_INDEXES) {
    if (!(await buildIndexIfRoom(env, index))) return;
  }
  await setState(env, 'filter_indexes', '2');
}

// Builds an index unless that would take the day past the stopping point.
// Returns whether the index is there now.
async function buildIndexIfRoom(env: Env, index: { name: string; create: string; count: string }): Promise<boolean> {
  const exists = await env.DB.prepare("SELECT 1 AS ok FROM sqlite_master WHERE type = 'index' AND name = ?")
    .bind(index.name)
    .first();
  if (exists) return true;
  const written = await writesToday(env);
  if (written >= DAILY_WRITE_STOP) return false;
  const rows = (await env.DB.prepare(index.count).first<{ n: number }>())?.n ?? 0;
  if (written + rows > DAILY_WRITE_STOP) {
    console.log(`Not enough room today to build ${index.name} (${rows} rows)`);
    return false;
  }
  await addWrites(env, rowsWritten([await env.DB.prepare(index.create).run()]));
  return true;
}

// The policy-area job looks for the newest bills that have no policy area yet.
// Without an index of just those bills, it pages through every bill that
// already has one to find them, tens of thousands of rows every 5 minutes.
// This index holds only the bills still waiting, so each run reads about 25
// rows. Building it writes one row per waiting bill, so it waits for a day
// with room.
async function ensurePolicyTodoIndex(env: Env) {
  if ((await getState(env, 'policy_todo_index')) === '1') return;
  const built = await buildIndexIfRoom(env, {
    name: 'idx_bills_policy_todo',
    create: `CREATE INDEX IF NOT EXISTS idx_bills_policy_todo
         ON bills(COALESCE(latest_action_date, introduced_date)) WHERE policy_area IS NULL`,
    count: 'SELECT COUNT(*) AS n FROM bills WHERE policy_area IS NULL',
  });
  if (built) await setState(env, 'policy_todo_index', '1');
}

// ---------- Daily write limit ----------
//
// D1's free plan allows 100,000 rows written a day for the whole account, and
// refuses every write after that until midnight UTC: people couldn't track a
// bill, save their district or report a mistake. So the site keeps its own
// count for the day and pauses all background work at DAILY_WRITE_STOP. The
// rest is kept for what visitors save, and for work already under way when the
// count gets there. The count starts again at midnight UTC, with Cloudflare's.
//
// Not counted, because they're small and visitors shouldn't wait on the
// count: tracked items, saved districts, the site's own notes in sync_state,
// and the assistant's usage notes.
const DAILY_WRITE_STOP = 80000;

// Catching up on older bills, sponsors and committees stops sooner, leaving
// room for the hourly refresh of new and changed bills.
const DAILY_BACKFILL_WRITES = 30000;

function rowsWritten(results: { meta?: any }[]): number {
  return results.reduce((sum, r) => sum + (Number(r?.meta?.rows_written) || 0), 0);
}

function writesKey() {
  return `writes_${new Date().toISOString().slice(0, 10)}`;
}

async function writesToday(env: Env): Promise<number> {
  return Number(await getState(env, writesKey())) || 0;
}

// Adds to the day's count, with one more for saving the count itself.
async function addWrites(env: Env, n: number) {
  if (!n) return;
  const rows = n + 1;
  await env.DB.prepare(
    `INSERT INTO sync_state (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = CAST(CAST(CAST(value AS INTEGER) + ? AS INTEGER) AS TEXT)`
  )
    .bind(writesKey(), String(rows), rows)
    .run();
}

// True once the day's background writing is used up. One row read.
async function backgroundPaused(env: Env): Promise<boolean> {
  return (await writesToday(env)) >= DAILY_WRITE_STOP;
}

// ---------- Helpers ----------

// The 119th Congress runs 2025-2026, the 120th 2027-2028, and so on. A new
// Congress begins at noon Eastern time on January 3 of an odd year (17:00
// UTC), so January 1 and 2 still belong to the one before it.
function currentCongress(now = new Date()) {
  const year = now.getUTCFullYear();
  const congress = Math.floor((year - 1789) / 2) + 1;
  const startsThisYear = year % 2 === 1;
  const beforeStart = now.getTime() < Date.UTC(year, 0, 3, 17);
  return startsThisYear && beforeStart ? congress - 1 : congress;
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

class CongressApiError extends Error {
  constructor(readonly status: number) {
    super(`Congress.gov API returned status ${status}`);
  }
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
  if (!res.ok) throw new CongressApiError(res.status);
  return res.json() as Promise<any>;
}

// ---------- Search ----------

// Lowercases text and turns punctuation into spaces, padded with a space at
// each end, so a search can match whole words with LIKE '% word%'.
function searchText(text: string): string {
  const words = (text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  return words ? ` ${words} ` : ' ';
}

// Common abbreviations in bill searches, and the full names bill titles use.
// A search for one of these matches the abbreviation as its own word, or the
// full name.
const ABBREVIATIONS: Record<string, string[]> = {
  aca: ['affordable care act'],
  ai: ['artificial intelligence'],
  atf: ['bureau of alcohol tobacco firearms', 'alcohol tobacco firearms and explosives'],
  cbp: ['customs and border protection'],
  cdc: ['centers for disease control'],
  cfpb: ['consumer financial protection bureau', 'bureau of consumer financial protection'],
  chip: ["children s health insurance program", 'childrens health insurance program'],
  cia: ['central intelligence agency'],
  cms: ['centers for medicare and medicaid services', 'centers for medicare medicaid services'],
  dea: ['drug enforcement administration'],
  dhs: ['department of homeland security', 'homeland security'],
  doc: ['department of commerce'],
  dod: ['department of defense'],
  doe: ['department of energy'],
  doi: ['department of the interior'],
  doj: ['department of justice'],
  dol: ['department of labor'],
  dot: ['department of transportation'],
  epa: ['environmental protection'],
  faa: ['federal aviation administration'],
  fbi: ['federal bureau of investigation'],
  fcc: ['federal communications commission'],
  fda: ['food and drug administration'],
  fema: ['federal emergency management agency'],
  ferc: ['federal energy regulatory commission'],
  ftc: ['federal trade commission'],
  gao: ['government accountability office'],
  hhs: ['department of health and human services', 'health and human services'],
  hud: ['department of housing and urban development', 'housing and urban development'],
  ice: ['immigration and customs enforcement'],
  irs: ['internal revenue service'],
  nasa: ['national aeronautics and space administration'],
  ndaa: ['national defense authorization act'],
  nih: ['national institutes of health'],
  noaa: ['national oceanic and atmospheric administration'],
  nps: ['national park service'],
  nsa: ['national security agency'],
  nsf: ['national science foundation'],
  omb: ['office of management and budget'],
  opm: ['office of personnel management'],
  osha: ['occupational safety and health administration'],
  sba: ['small business administration'],
  sec: ['securities and exchange commission'],
  snap: ['supplemental nutrition assistance program'],
  ssa: ['social security administration'],
  tanf: ['temporary assistance for needy families'],
  tsa: ['transportation security administration'],
  usda: ['department of agriculture'],
  usps: ['postal service'],
  va: ['veterans affairs'],
  wic: ['women infants and children'],
};

// What a search looks through: the bill's title plus its policy area (like
// "Environmental Protection"), once that has been loaded from Congress.gov.
const SEARCHABLE = "(search_text || COALESCE(policy_search, ''))";

// Builds the SQL for a search. Every word typed must appear in the title or
// policy area as the start of a word, so "EPA" doesn't match "Department",
// while "health" still matches "healthcare". Abbreviations also match their
// full name.
function buildTitleSearch(query: string): { sql: string; params: string[] } {
  // D1 caps a LIKE pattern at 50 bytes, so very long words are shortened.
  const words = searchText(query)
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 8)
    .map((w) => w.slice(0, 40));
  const parts: string[] = [];
  const params: string[] = [];
  for (const word of words) {
    const fullNames = ABBREVIATIONS[word];
    if (fullNames) {
      const options = [word, ...fullNames].map(() => `${SEARCHABLE} LIKE ?`);
      parts.push(`(${options.join(' OR ')})`);
      params.push(`% ${word} %`, ...fullNames.map((n) => `%${searchText(n).trimEnd()}%`));
    } else {
      parts.push(`${SEARCHABLE} LIKE ?`);
      params.push(`% ${word}%`);
    }
  }
  return { sql: parts.length ? parts.join(' AND ') : '1=0', params };
}

// Fills in search_text for bills saved before it existed, a batch at a time.
async function fillSearchText(env: Env, limit: number): Promise<number> {
  const { results } = await env.DB.prepare('SELECT id, title FROM bills WHERE search_text IS NULL LIMIT ?')
    .bind(limit)
    .all<{ id: string; title: string }>();
  if (!results.length) return 0;
  const stmt = env.DB.prepare('UPDATE bills SET search_text = ? WHERE id = ?');
  await addWrites(env, rowsWritten(await env.DB.batch(results.map((r) => stmt.bind(searchText(r.title), r.id)))));
  return results.length;
}

// New bills get search_text when they're saved, so this only matters for
// bills saved before the column existed. Each check reads the whole table,
// so once a check finds none left it stops for good.
async function fillOldSearchText(env: Env) {
  if ((await getState(env, 'search_text_filled')) === '1') return;
  if (await backgroundPaused(env)) return;
  if ((await fillSearchText(env, 5000)) === 0) await setState(env, 'search_text_filled', '1');
}

// ---------- Syncing bills from Congress.gov ----------

// Saves bills and returns how many were sent. Pass onWrites to learn how many
// database rows that cost (each bill also updates the table's indexes).
async function saveBills(env: Env, rawBills: any[], onWrites?: (rows: number) => void): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const stmt = env.DB.prepare(
    `INSERT INTO bills (id, bill_number, congress, title, summary, chamber, status, introduced_date, update_date,
                        bill_type, latest_action, latest_action_date, search_text)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       title = excluded.title,
       search_text = excluded.search_text,
       -- Look the policy area up again if Congress.gov changed the bill.
       policy_area = CASE WHEN bills.update_date IS excluded.update_date THEN bills.policy_area ELSE NULL END,
       summary = excluded.summary,
       status = excluded.status,
       update_date = excluded.update_date,
       bill_type = excluded.bill_type,
       latest_action = excluded.latest_action,
       latest_action_date = excluded.latest_action_date
     -- Skip bills that haven't changed, so the hourly refresh doesn't spend the
     -- free plan's daily write limit rewriting identical rows.
     WHERE bills.update_date IS NOT excluded.update_date
        OR bills.latest_action IS NOT excluded.latest_action
        OR bills.title IS NOT excluded.title`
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
        b.latestAction?.actionDate || null,
        searchText(b.title || '')
      );
    });

  if (statements.length > 0) {
    const results = await env.DB.batch(statements);
    onWrites?.(rowsWritten(results));
  }
  return statements.length;
}

// Newest-updated bills across all of Congress. Each pass asks only for bills
// Congress.gov changed since the last pass began (with two hours to spare),
// and pages through them, so a busy hour like the first days of a new
// Congress, when hundreds of bills are introduced at once, isn't cut off at
// 250. Bills that haven't changed cost no writes (see saveBills).
//
// A pass can take several runs: when there are more than LATEST_PAGES_PER_RUN
// pages, or when the day's writes run out and it has to wait for midnight UTC.
// Where it got to is kept in latest_offset, and when it began in
// latest_started. The list is newest first, so bills changed meanwhile only
// push the rest further down: nothing is skipped, and since the next pass
// starts from when this one began, it picks those up.
const LATEST_PAGES_PER_RUN = 6;

async function syncLatest(env: Env): Promise<number> {
  await ensureSchema(env);
  // Skip bills from Congresses the site doesn't keep. Congress.gov sometimes
  // touches the record of an old bill, which would otherwise pull it in.
  const oldest = Math.min(...keptCongresses());
  const from = await getState(env, 'latest_from');
  const savedOffset = Number(await getState(env, 'latest_offset')) || 0;
  let offset = savedOffset;
  let startedAt = new Date().toISOString();
  if (from && offset > 0) startedAt = (await getState(env, 'latest_started')) || startedAt;
  let saved = 0;

  for (let page = 0; page < LATEST_PAGES_PER_RUN; page++) {
    if (await backgroundPaused(env)) break;
    const params: Record<string, string> = { limit: '250', sort: 'updateDate desc' };
    if (from) {
      params.fromDateTime = from;
      params.offset = String(offset);
    }
    let data: any;
    try {
      data = await congressGet(env, '/bill', params);
    } catch (err) {
      // If Congress.gov won't take the date filter, fall back to the newest
      // 250 and start the window again next hour. For any other trouble, keep
      // the place and try again next hour.
      if (!from || !(err instanceof CongressApiError && err.status === 400)) {
        await saveLatestPlace(env, savedOffset, offset, startedAt);
        throw err;
      }
      console.error('Bill update window failed, using the newest 250:', err);
      await setState(env, 'latest_from', '');
      await setState(env, 'latest_offset', '0');
      return saved + (await syncLatestPage(env, oldest));
    }
    const raw: any[] = data.bills ?? [];
    let written = 0;
    saved += await saveBills(
      env,
      raw.filter((b: any) => Number(b?.congress) >= oldest),
      (rows) => (written = rows)
    );
    await addWrites(env, written);
    offset += raw.length;
    if (!from || raw.length < 250) {
      // Caught up: the next pass starts two hours before this one began.
      const nextFrom = new Date(Date.parse(startedAt) - 2 * 60 * 60 * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
      await setState(env, 'latest_from', nextFrom);
      await setState(env, 'latest_offset', '0');
      return saved;
    }
  }
  await saveLatestPlace(env, savedOffset, offset, startedAt);
  return saved;
}

// Keeps the place in an unfinished pass, if it moved. latest_started goes
// first, so there is never an offset without the time its pass began.
async function saveLatestPlace(env: Env, savedOffset: number, offset: number, startedAt: string) {
  if (offset === savedOffset) return;
  await setState(env, 'latest_started', startedAt);
  await setState(env, 'latest_offset', String(offset));
}

async function syncLatestPage(env: Env, oldest: number): Promise<number> {
  const data = await congressGet(env, '/bill', { limit: '250', sort: 'updateDate desc' });
  const bills = (data.bills ?? []).filter((b: any) => Number(b?.congress) >= oldest);
  let written = 0;
  const saved = await saveBills(env, bills, (rows) => (written = rows));
  await addWrites(env, written);
  return saved;
}

// How many Congresses the site keeps: the current one and the three before
// it, but never older than FIRST_KEPT_CONGRESS. Until January 3, 2027 that's
// the 119th, 118th and 117th; from then on the 120th joins them. When the
// 121st begins in 2029, the 117th is cleared out a little at a time.
const CONGRESSES_TO_KEEP = 4;
const FIRST_KEPT_CONGRESS = 117;
// Pages of 250 bills loaded per hourly run. Each new bill costs about 8 rows
// written (the bill plus its indexes), and the free plan allows 100,000 rows
// written a day for the whole site, so loading older bills is also held to a
// daily share (DAILY_BACKFILL_WRITES). That leaves room all day for people
// tracking bills, saving a district and the hourly refresh of new bills.
const BACKFILL_PAGES_PER_RUN = 1;

function keptCongresses(): number[] {
  const current = currentCongress();
  const oldest = Math.max(FIRST_KEPT_CONGRESS, current - CONGRESSES_TO_KEEP + 1);
  return Array.from({ length: current - oldest + 1 }, (_, i) => current - i);
}

// Works back through the kept Congresses, newest first, 250 bills at a time,
// so search and filters cover more than the newest bills. Each run picks up
// where the last one stopped, and stops once every kept Congress is loaded.
async function syncBackfill(env: Env): Promise<number> {
  await ensureSchema(env);
  let saved = 0;
  let pagesLeft = BACKFILL_PAGES_PER_RUN;
  if ((await writesToday(env)) >= DAILY_BACKFILL_WRITES) return 0;

  for (const congress of keptCongresses()) {
    const key = `backfill_offset_${congress}`;
    while (pagesLeft > 0) {
      const row = await env.DB.prepare('SELECT value FROM sync_state WHERE key = ?').bind(key).first<{ value: string }>();
      if (row?.value === 'done') break;
      const offset = Number(row?.value || 0);

      const data = await congressGet(env, `/bill/${congress}`, {
        limit: '250',
        offset: String(offset),
        sort: 'updateDate desc',
      });
      const bills: any[] = data.bills ?? [];
      let written = 0;
      saved += await saveBills(env, bills, (rows) => (written = rows));
      await addWrites(env, written);
      pagesLeft -= 1;

      const next = bills.length < 250 ? 'done' : String(offset + bills.length);
      await env.DB.prepare(
        'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
      )
        .bind(key, next)
        .run();
      if (next === 'done') break;
    }
    if (pagesLeft === 0) break;
  }
  return saved;
}

// Congress.gov's bill list doesn't include each bill's policy area, so it is
// looked up one bill at a time, newest first. 25 bills every 5 minutes is
// 300 an hour, well under Congress.gov's limit of 5,000 requests an hour. With
// the sponsor and committee jobs below, each 5-minute run makes at most 45
// outside requests, plus 1 for a news feed, under the free plan's 50. A bill
// with no policy area yet is saved as '' and looked up again when Congress.gov
// next changes it.
const POLICY_AREAS_PER_RUN = 25;

// Writes nothing when the bill already has this policy area.
async function savePolicyArea(env: Env, id: string, policyArea: string | null | undefined) {
  const area = policyArea || '';
  const result = await env.DB.prepare('UPDATE bills SET policy_area = ?1, policy_search = ?2 WHERE id = ?3 AND policy_area IS NOT ?1')
    .bind(area, area ? searchText(area) : '', id)
    .run();
  await addWrites(env, rowsWritten([result]));
}

async function syncPolicyAreas(env: Env): Promise<number> {
  await ensureSchema(env);
  if (await backgroundPaused(env)) return 0;
  // Name the index outright: without table statistics SQLite may otherwise
  // pick the policy_area index and sort every waiting bill.
  const indexed = (await getState(env, 'policy_todo_index')) === '1' ? ' INDEXED BY idx_bills_policy_todo' : '';
  const { results } = await env.DB.prepare(
    `SELECT id FROM bills${indexed} WHERE policy_area IS NULL
     ORDER BY COALESCE(latest_action_date, introduced_date) DESC LIMIT ?`
  )
    .bind(POLICY_AREAS_PER_RUN)
    .all<{ id: string }>();
  const stmt = env.DB.prepare(
    'UPDATE bills SET policy_area = ?, policy_search = ?, sponsor_id = COALESCE(?, sponsor_id) WHERE id = ?'
  );
  const updates: D1PreparedStatement[] = [];
  for (const { id } of results) {
    const match = /^(\d+)-([a-z]+)-(\d+)$/.exec(id);
    if (!match) continue;
    const [, congress, type, number] = match;
    try {
      const data = await congressGet(env, `/bill/${congress}/${type}/${number}`);
      const area: string = data?.bill?.policyArea?.name || '';
      const sponsor: string | null = data?.bill?.sponsors?.[0]?.bioguideId || null;
      updates.push(stmt.bind(area, area ? searchText(area) : '', sponsor, id));
    } catch (err) {
      // Stop for this run if Congress.gov is having trouble; try again next time.
      console.error('Policy area lookup failed:', err);
      break;
    }
  }
  if (updates.length) await addWrites(env, rowsWritten(await env.DB.batch(updates)));
  return updates.length;
}

// ---------- Sponsors and committees (for the Legislation filters) ----------

async function olderCongressesLoaded(env: Env): Promise<boolean> {
  const [, ...older] = keptCongresses();
  for (const congress of older) {
    if ((await getState(env, `backfill_offset_${congress}`)) !== 'done') return false;
  }
  return true;
}
const SPONSOR_REQUESTS_PER_RUN = 10;
const COMMITTEE_REQUESTS_PER_RUN = 10;

async function getState(env: Env, key: string): Promise<string | null> {
  const row = await env.DB.prepare('SELECT value FROM sync_state WHERE key = ?').bind(key).first<{ value: string }>();
  return row?.value ?? null;
}

async function setState(env: Env, key: string, value: string) {
  await env.DB.prepare(
    'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  )
    .bind(key, value)
    .run();
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Fills in who sponsored each bill, one member of Congress at a time, from
// their list of sponsored bills (250 bills per request, newest first). New
// bills get their sponsor from the policy area job above, so a full pass over
// all members only needs to run once a week.
async function syncSponsors(env: Env): Promise<number> {
  await ensureSchema(env);
  if (!(await olderCongressesLoaded(env))) return 0;
  if ((await writesToday(env)) >= DAILY_BACKFILL_WRITES) return 0;

  const finished = await getState(env, 'sponsors_pass_done');
  if (finished && Date.now() - Date.parse(finished) < WEEK_MS) return 0;

  const { results: members } = await env.DB.prepare(
    'SELECT id FROM legislators WHERE is_current = 1 ORDER BY id'
  ).all<{ id: string }>();
  if (!members.length) return 0;

  const kept = keptCongresses();
  const oldest = Math.min(...kept);
  // Cursor: "<member index>:<offset>"
  const [startIndex, startOffset] = (await getState(env, 'sponsors_cursor') || '0:0').split(':').map(Number);
  let index = startIndex || 0;
  let offset = startOffset || 0;
  let requests = 0;
  let written = 0;

  const stmt = env.DB.prepare(
    `UPDATE bills SET
       sponsor_id = ?1,
       policy_area = COALESCE(policy_area, ?2),
       policy_search = CASE WHEN policy_area IS NULL AND ?3 IS NOT NULL THEN ?3 ELSE policy_search END
     WHERE id = ?4 AND (sponsor_id IS NOT ?1 OR (policy_area IS NULL AND ?2 IS NOT NULL))`
  );

  while (index < members.length && requests < SPONSOR_REQUESTS_PER_RUN) {
    const memberId = members[index].id;
    let data: any;
    try {
      data = await congressGet(env, `/member/${memberId}/sponsored-legislation`, {
        limit: '250',
        offset: String(offset),
      });
    } catch (err) {
      console.error('Sponsored bills lookup failed:', err);
      break;
    }
    requests += 1;
    const items: any[] = data?.sponsoredLegislation ?? [];
    const updates = items
      .filter((b) => b?.type && b?.number && kept.includes(Number(b.congress)))
      .map((b) => {
        const area: string | null = b.policyArea?.name || null;
        return stmt.bind(memberId, area, area ? searchText(area) : null, `${b.congress}-${String(b.type).toLowerCase()}-${b.number}`);
      });
    if (updates.length) {
      const n = rowsWritten(await env.DB.batch(updates));
      written += n;
    }
    // The list is newest first, so stop once it reaches bills older than the
    // Congresses the site keeps.
    const last = items[items.length - 1];
    const reachedOld = last && Number(last.congress) < oldest;
    if (items.length < 250 || reachedOld || offset >= 1000) {
      index += 1;
      offset = 0;
    } else {
      offset += 250;
    }
  }

  await addWrites(env, written);
  if (index >= members.length) {
    await setState(env, 'sponsors_cursor', '0:0');
    await setState(env, 'sponsors_pass_done', new Date().toISOString());
  } else {
    await setState(env, 'sponsors_cursor', `${index}:${offset}`);
  }
  return written;
}

// Committees: the list is refreshed once a week (3 requests per Congress),
// then each committee's referred bills are read 250 at a time. A full pass
// runs once a day; after the first one it only asks for bills changed since
// the last pass.
async function syncCommitteeList(env: Env): Promise<number> {
  const statements: D1PreparedStatement[] = [];
  const stmt = env.DB.prepare(
    'INSERT INTO committees (code, name, chamber) VALUES (?, ?, ?) ON CONFLICT(code) DO UPDATE SET name = excluded.name, chamber = excluded.chamber'
  );
  const seen = new Set<string>();
  // Newest Congress first, so a renamed committee keeps its current name.
  for (const congress of keptCongresses()) {
    for (const chamber of ['house', 'senate', 'joint']) {
      const data = await congressGet(env, `/committee/${congress}/${chamber}`, { limit: '250' });
      for (const c of data?.committees ?? []) {
        const code = String(c?.systemCode || '').toLowerCase();
        // Full committees only; bills are listed under the full committee.
        if (!code || c?.parent || seen.has(code)) continue;
        seen.add(code);
        statements.push(stmt.bind(code, String(c.name || code), String(c.chamber || chamber)));
      }
    }
  }
  if (statements.length) await addWrites(env, rowsWritten(await env.DB.batch(statements)));
  await setState(env, 'committees_listed', new Date().toISOString());
  return statements.length;
}

async function syncCommitteeBills(env: Env): Promise<number> {
  await ensureSchema(env);
  if (!(await olderCongressesLoaded(env))) return 0;
  if ((await writesToday(env)) >= DAILY_BACKFILL_WRITES) return 0;

  const listed = await getState(env, 'committees_listed');
  if (!listed || Date.now() - Date.parse(listed) > WEEK_MS) {
    await syncCommitteeList(env);
    return 0; // the list used this run's requests
  }

  const finished = await getState(env, 'committee_pass_done');
  if (finished && Date.now() - Date.parse(finished) < 24 * 60 * 60 * 1000) return 0;

  const { results: committees } = await env.DB.prepare('SELECT code, chamber FROM committees ORDER BY code').all<{
    code: string;
    chamber: string;
  }>();
  if (!committees.length) return 0;

  const kept = keptCongresses();
  // Only ask for bills changed since two days before the last full pass, or
  // since the oldest kept Congress began, the first time.
  const since = finished
    ? new Date(Date.parse(finished) - 2 * 24 * 60 * 60 * 1000)
    : new Date(Date.UTC(1789 + (Math.min(...kept) - 1) * 2, 0, 1));
  const fromDateTime = since.toISOString().replace(/\.\d{3}Z$/, 'Z');

  const [startIndex, startOffset] = (await getState(env, 'committee_cursor') || '0:0').split(':').map(Number);
  let index = startIndex || 0;
  let offset = startOffset || 0;
  let requests = 0;
  let written = 0;
  const stmt = env.DB.prepare('INSERT OR IGNORE INTO bill_committees (committee_code, bill_id) VALUES (?, ?)');

  while (index < committees.length && requests < COMMITTEE_REQUESTS_PER_RUN) {
    const { code, chamber } = committees[index];
    let data: any;
    try {
      data = await congressGet(env, `/committee/${chamber.toLowerCase()}/${code}/bills`, {
        limit: '250',
        offset: String(offset),
        fromDateTime,
      });
    } catch (err) {
      // A committee Congress.gov no longer lists: skip it.
      console.error(`Committee bills lookup failed for ${code}:`, err);
      requests += 1;
      index += 1;
      offset = 0;
      continue;
    }
    requests += 1;
    const items: any[] = data?.['committee-bills']?.bills ?? data?.committeeBills?.bills ?? [];
    const inserts = items
      .filter((b) => b?.type && b?.number && kept.includes(Number(b.congress)))
      .map((b) => stmt.bind(code, `${b.congress}-${String(b.type).toLowerCase()}-${b.number}`));
    if (inserts.length) written += rowsWritten(await env.DB.batch(inserts));
    if (items.length < 250 || offset >= 50000) {
      index += 1;
      offset = 0;
    } else {
      offset += 250;
    }
  }

  await addWrites(env, written);
  if (index >= committees.length) {
    await setState(env, 'committee_cursor', '0:0');
    await setState(env, 'committee_pass_done', new Date().toISOString());
  } else {
    await setState(env, 'committee_cursor', `${index}:${offset}`);
  }
  return written;
}

// Removes bills from Congresses older than the ones the site keeps, unless
// someone is tracking that bill. A whole Congress is about 17,000 bills, and
// each deleted bill counts as several rows written (the bill and its
// indexes), so it goes a batch at a time inside the daily write budget
// rather than all at once.
const PRUNE_BILLS_PER_RUN = 1000;

async function pruneOldCongresses(env: Env) {
  if ((await writesToday(env)) >= DAILY_BACKFILL_WRITES) return;
  const oldest = Math.min(...keptCongresses());
  const result = await env.DB.prepare(
    `DELETE FROM bills WHERE id IN (
       SELECT id FROM bills WHERE congress < ?
         AND id NOT IN (SELECT item_id FROM tracked_items WHERE item_type = 'bill')
       LIMIT ?)`
  )
    .bind(oldest, PRUNE_BILLS_PER_RUN)
    .run();
  await addWrites(env, rowsWritten([result]));
}

// Checks one news feed, unless background work is paused for the day.
async function refreshNews(env: Env, minAgeMs: number) {
  if (await backgroundPaused(env)) return;
  await addWrites(env, await refreshStalestFeed(env, currentCongress(), minAgeMs));
}

// Each step checks the day's writes itself, so any of them can stop part way
// and carry on after midnight UTC.
async function syncAll(env: Env) {
  await ensureSchema(env);
  await pruneOldCongresses(env);
  await fillOldSearchText(env);
  const latest = await syncLatest(env);
  const older = await syncBackfill(env);
  return { latest, older };
}

// ---------- API routes ----------

// "updated" sorts by the date of each bill's latest action, newest first.
// Congress.gov's own update date changes for clerical edits, so it isn't a
// good stand-in for "latest activity". The id settles ties, so a bill never
// shows on two pages.
const SORTS: Record<string, string> = {
  updated: 'COALESCE(latest_action_date, introduced_date) DESC, update_date DESC, id',
  introduced: 'introduced_date DESC, id',
};

// D1's free plan allows 5 million rows read a day for the whole account, and
// refuses every read after that until midnight UTC, which takes the whole site
// down. Counting or searching the bills reads all of them (more than 57,000),
// so the totals are saved, lists are kept at Cloudflare's edge, and searches
// stop for the day at this many rows. Everything else keeps working then.
const DAILY_LIST_READS = 3_000_000;
// A list that reads more rows than this stops at DAILY_LIST_READS too.
const CHEAP_LIST_READS = 5000;
// A search with no more matches than this needs only one pass over the bills.
const FEW_MATCHES = 1000;
// How long a list is kept at the edge. New bills come in once an hour.
const LIST_CACHE_SECONDS = 600;

function edgeCache(): Cache | undefined {
  return (globalThis as any).caches?.default as Cache | undefined;
}

function listReadsKey() {
  return `list_reads_${new Date().toISOString().slice(0, 10)}`;
}

function rowsRead(results: { meta?: any }[]): number {
  return results.reduce((sum, r) => sum + (Number(r?.meta?.rows_read) || 0), 0);
}

// Small reads aren't worth a database write to count.
async function addListReads(env: Env, n: number) {
  if (n < 1000) return;
  await env.DB.prepare(
    `INSERT INTO sync_state (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = CAST(CAST(CAST(value AS INTEGER) + ? AS INTEGER) AS TEXT)`
  )
    .bind(listReadsKey(), String(n), n)
    .run();
}

// How many bills there are of each Congress, chamber and status, from one
// pass over the table, saved for a few hours. Any mix of those three filters
// gets its total from here instead of counting the bills again.
interface BillCounts {
  at: string;
  all: number;
  // [Congress, chamber ('' if it's neither), status, how many]
  parts: [number, string, string, number][];
}
const COUNTS_KEY = 'bill_counts';
const COUNTS_TRIED_KEY = 'bill_counts_tried';
const HOUR_MS = 60 * 60 * 1000;
const COUNTS_KEEP_MS = 6 * HOUR_MS;

async function countBills(env: Env): Promise<BillCounts | null> {
  // Only the request that claims the turn counts, at most once an hour, so a
  // burst of visits can't repeat it.
  const now = Date.now();
  const claim = await env.DB.prepare(
    `INSERT INTO sync_state (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value WHERE sync_state.value < ?`
  )
    .bind(COUNTS_TRIED_KEY, new Date(now).toISOString(), new Date(now - HOUR_MS).toISOString())
    .run();
  if (!claim.meta?.changes) return null;
  // Adding up each part in one row reads every bill once. GROUP BY would also
  // sort them, which counts as reading them twice.
  const parts = keptCongresses().flatMap((congress) =>
    ['House', 'Senate', ''].flatMap((chamber) => STATUSES.map((status) => ({ congress, chamber, status })))
  );
  const sums = parts.map(({ congress, chamber, status }, i) => {
    const inChamber = chamber ? `chamber = '${chamber}'` : "chamber NOT IN ('House', 'Senate')";
    return `SUM(congress = ${congress} AND status = '${status}' AND ${inChamber}) AS p${i}`;
  });
  const row = await env.DB.prepare(`SELECT COUNT(*) AS total, ${sums.join(', ')} FROM bills`).first<Record<string, number | null>>();
  if (!row?.total) return null;
  const counts: BillCounts = {
    at: new Date(now).toISOString(),
    all: row.total,
    parts: parts.map((p, i) => [p.congress, p.chamber, p.status, row[`p${i}`] ?? 0] as BillCounts['parts'][number]).filter((p) => p[3] > 0),
  };
  await setState(env, COUNTS_KEY, JSON.stringify(counts));
  return counts;
}

function recountBills(env: Env, ctx: ExecutionContext) {
  ctx.waitUntil(countBills(env).catch((err) => console.error('Could not count bills:', err)));
}

async function billCounts(env: Env, ctx: ExecutionContext): Promise<BillCounts | null> {
  let saved: BillCounts | null = null;
  try {
    saved = JSON.parse((await getState(env, COUNTS_KEY)) || 'null');
  } catch {
    /* Unreadable, so they're counted again. */
  }
  if (!saved?.all) return countBills(env);
  if (Date.now() - Date.parse(saved.at) > COUNTS_KEEP_MS) recountBills(env, ctx);
  return saved;
}

async function getBills(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const get = (name: string) => (url.searchParams.get(name) || '').trim();
  const search = get('search').toLowerCase().replace(/\s+/g, ' ').slice(0, 200);
  const chamber = get('chamber');
  const status = get('status');
  const congress = get('congress');
  const topic = get('topic');
  const sponsor = get('sponsor').toUpperCase();
  const committee = get('committee').toLowerCase();
  const sortName = SORTS[get('sort')] ? get('sort') : 'updated';
  const page = Math.min(100_000, Math.max(1, Math.floor(Number(get('page')) || 1)));
  const offset = (page - 1) * PAGE_SIZE;
  const browserCache = { 'Cache-Control': 'public, max-age=60' };

  // Filters that can't match anything are answered without the database.
  if (
    (search && !searchText(search).trim()) ||
    (chamber && !['House', 'Senate'].includes(chamber)) ||
    (status && !STATUSES.includes(status)) ||
    (congress && !/^\d{1,3}$/.test(congress)) ||
    (topic && !POLICY_AREAS.includes(topic)) ||
    (sponsor && !/^[A-Z]\d{6}$/.test(sponsor)) ||
    (committee && !/^[a-z0-9]{1,12}$/.test(committee))
  ) {
    return json({ bills: [], total: 0, page, pageSize: PAGE_SIZE }, 200, browserCache);
  }

  // One saved copy per list, however the address is written, so adding to it
  // can't skip the copy.
  const listAddress = new URL('/api/bills', url);
  const parts = { v: '1', search, chamber, status, congress: congress && String(Number(congress)), topic, sponsor, committee, sort: sortName, page: String(page) };
  for (const [name, value] of Object.entries(parts)) if (value) listAddress.searchParams.set(name, value);
  const cache = edgeCache();
  const cached = await cache?.match(listAddress.toString());
  if (cached) return cached;

  if (!(await mayDo(env, request, 'list'))) return tooMany();

  await ensureSchema(env);
  // First visit with an empty database: fill it once so the page isn't blank.
  if (env.CONGRESS_API_KEY && !(await env.DB.prepare('SELECT 1 AS ok FROM bills LIMIT 1').first())) await syncLatest(env);
  const list = await listBills(env, ctx, { search, chamber, status, congress, topic, sponsor, committee, sortName, offset });
  if (!list) return json({ error: 'Something went wrong on our end.' }, 503, { 'Cache-Control': 'no-store' });

  const body = { ...list, page, pageSize: PAGE_SIZE };
  if (cache && (list.total > 0 || search || topic || sponsor || committee)) {
    const copy = json(body, 200, { 'Cache-Control': `public, max-age=60, s-maxage=${LIST_CACHE_SECONDS}` });
    ctx.waitUntil(cache.put(listAddress.toString(), copy as any));
  }
  return json(body, 200, browserCache);
}

interface ListQuery {
  search: string;
  chamber: string;
  status: string;
  congress: string;
  topic: string;
  sponsor: string;
  committee: string;
  sortName: string;
  offset: number;
}

// One page of bills and how many match in all, or null when the day's share
// of database reads for searches is used up.
async function listBills(env: Env, ctx: ExecutionContext, q: ListQuery): Promise<{ bills: any[]; total: number } | null> {
  const { search, chamber, status, congress, topic, sponsor, committee, offset } = q;
  const sort = SORTS[q.sortName];

  // A bill number typed any way ("H.R. 1234", "hr1234", "HR 1234") is looked
  // up by its id, one row per Congress, instead of searching every bill.
  const compact = search.replace(/[\s.]/g, '');
  const numbered = /^([a-z]+)(\d+)$/.exec(compact);
  if (numbered && offset === 0) {
    const ids = keptCongresses().flatMap((c) => cleanBillId(`${c}-${numbered[1]}-${numbered[2]}`) ?? []);
    const { results } = ids.length
      ? await env.DB.prepare(`SELECT * FROM bills WHERE id IN (${ids.map(() => '?').join(',')}) ORDER BY ${sort}`).bind(...ids).all<any>()
      : { results: [] as any[] };
    const bills = results.filter(
      (b) =>
        (!chamber || b.chamber === chamber) &&
        (!status || b.status === status) &&
        (!congress || b.congress === Number(congress)) &&
        (!topic || b.policy_area === topic) &&
        (!sponsor || b.sponsor_id === sponsor)
    );
    // With a committee filter too, the search below works it out.
    if (results.length && !committee) return { bills, total: bills.length };
  }

  // What to look for, as conditions that can be written so the database
  // doesn't use that column's index (a "+" in front).
  interface Condition {
    sql: (plus: string) => string;
    params: (string | number)[];
  }
  const equals = (column: string, value: string | number): Condition => ({ sql: (plus) => `${plus}${column} = ?`, params: [value] });
  const places: { column: 0 | 1 | 2; value: string | number; condition: Condition }[] = [];
  if (congress) places.push({ column: 0, value: Number(congress), condition: equals('congress', Number(congress)) });
  if (chamber) places.push({ column: 1, value: chamber, condition: equals('chamber', chamber) });
  if (status) places.push({ column: 2, value: status, condition: equals('status', status) });

  // Walks the bills in order until the page is full. Cheap when many match.
  const walkTo = async (conditions: string[], params: (string | number)[]) => {
    const page = await env.DB.prepare(
      `SELECT * FROM bills${conditions.length ? ` WHERE ${conditions.join(' AND ')}` : ''} ORDER BY ${sort} LIMIT ? OFFSET ?`
    )
      .bind(...params, PAGE_SIZE, offset)
      .all<any>();
    await addListReads(env, rowsRead([page]));
    return page.results;
  };

  // The plain list, or any mix of Congress, chamber and status.
  const counts = !search && !topic && !sponsor && !committee ? await billCounts(env, ctx) : null;
  if (counts) {
    const count = (wanted: typeof places) =>
      wanted.length ? counts.parts.reduce((sum, p) => (wanted.every((w) => p[w.column] === w.value) ? sum + p[3] : sum), 0) : counts.all;
    const total = count(places);

    // Two ways to read a page: walk the bills newest first until enough
    // match, or read every bill that matches one filter and sort those. Take
    // the shorter.
    const walk = q.sortName === 'updated' ? Math.min(counts.all, ((offset + PAGE_SIZE) * counts.all) / Math.max(1, total)) : counts.all;
    const byFilter = places.map((p) => ({ ...p, n: count([p]) })).sort((a, b) => a.n - b.n);
    const useFilter = byFilter.length > 0 && byFilter[0].n < walk;
    if ((useFilter ? byFilter[0].n : walk) > CHEAP_LIST_READS && (await listReadsUsedUp(env))) return null;
    const bills = await walkTo(
      byFilter.map((f, i) => f.condition.sql(useFilter && i === 0 ? '' : '+')),
      byFilter.flatMap((f) => f.condition.params)
    );
    // The saved totals can be a few hours old, so go by the page when it
    // shows more, and count again soon (a new Congress starts from nothing).
    const seen = bills.length ? offset + bills.length : 0;
    if (seen > total && Date.now() - Date.parse(counts.at) > HOUR_MS) recountBills(env, ctx);
    return { bills, total: Math.max(total, seen) };
  }

  if (await listReadsUsedUp(env)) return null;
  const conditions = places.map((p) => p.condition);
  if (search) {
    // Match whole words in the title, or the bill number.
    const title = buildTitleSearch(search);
    conditions.push({
      sql: () => `((${title.sql}) OR LOWER(REPLACE(REPLACE(bill_number, ' ', ''), '.', '')) = ?)`,
      params: [...title.params, compact],
    });
  }
  if (topic) conditions.push(equals('policy_area', topic));
  if (sponsor) conditions.push(equals('sponsor_id', sponsor));
  if (committee) {
    conditions.push({ sql: (plus) => `${plus}id IN (SELECT bill_id FROM bill_committees WHERE committee_code = ?)`, params: [committee] });
  }
  const params = conditions.flatMap((c) => c.params);
  const where = conditions.length ? ` WHERE ${conditions.map((c) => c.sql('')).join(' AND ')}` : '';

  // Up to FEW_MATCHES, one pass finds them all, and they're sorted here.
  // Sorting in the database would count as reading them again.
  const found = await env.DB.prepare(
    `SELECT id, COALESCE(latest_action_date, introduced_date) AS latest, introduced_date AS introduced, update_date AS updated
     FROM bills${where} LIMIT ?`
  )
    .bind(...params, FEW_MATCHES + 1)
    .all<{ id: string; latest: string | null; introduced: string | null; updated: string | null }>();
  await addListReads(env, rowsRead([found]));
  if (found.results.length <= FEW_MATCHES) {
    const later = (a: string | null, b: string | null) => (a === b ? 0 : (a ?? '') < (b ?? '') ? 1 : -1);
    const ids = found.results
      .sort(
        (a, b) =>
          (q.sortName === 'introduced' ? later(a.introduced, b.introduced) : later(a.latest, b.latest) || later(a.updated, b.updated)) ||
          (a.id < b.id ? -1 : 1)
      )
      .slice(offset, offset + PAGE_SIZE)
      .map((r) => r.id);
    if (!ids.length) return { bills: [], total: found.results.length };
    const rows = await env.DB.prepare(`SELECT * FROM bills WHERE id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all<any>();
    const byId = new Map(rows.results.map((r) => [r.id, r]));
    return { bills: ids.map((id) => byId.get(id)).filter(Boolean), total: found.results.length };
  }
  // Many match, so count them, then walk to the page.
  const counted = await env.DB.prepare(`SELECT COUNT(*) AS total FROM bills${where}`).bind(...params).all<{ total: number }>();
  await addListReads(env, rowsRead([counted]));
  return { bills: await walkTo(conditions.map((c) => c.sql('+')), params), total: counted.results[0]?.total ?? 0 };
}

async function listReadsUsedUp(env: Env): Promise<boolean> {
  return (Number(await getState(env, listReadsKey())) || 0) >= DAILY_LIST_READS;
}

function tooMany(message = 'Too many requests. Please wait a minute and try again.'): Response {
  return json({ error: message }, 429, { 'Cache-Control': 'no-store', 'Retry-After': '60' });
}

// Congress.gov's fixed list of policy areas (each bill gets one).
const POLICY_AREAS = [
  'Agriculture and Food',
  'Animals',
  'Armed Forces and National Security',
  'Arts, Culture, Religion',
  'Civil Rights and Liberties, Minority Issues',
  'Commerce',
  'Congress',
  'Crime and Law Enforcement',
  'Economics and Public Finance',
  'Education',
  'Emergency Management',
  'Energy',
  'Environmental Protection',
  'Families',
  'Finance and Financial Sector',
  'Foreign Trade and International Finance',
  'Government Operations and Politics',
  'Health',
  'Housing and Community Development',
  'Immigration',
  'International Affairs',
  'Labor and Employment',
  'Law',
  'Native Americans',
  'Private Legislation',
  'Public Lands and Natural Resources',
  'Science, Technology, Communications',
  'Social Sciences and History',
  'Social Welfare',
  'Sports and Recreation',
  'Taxation',
  'Transportation and Public Works',
  'Water Resources Development',
];

async function getFilters(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  // The lists change at most daily, so keep a copy at Cloudflare's edge for
  // an hour instead of reading about 600 rows on every visit.
  const cache = (caches as any).default as Cache;
  const cacheKey = new Request(new URL('/api/bill-filters?v=2', request.url).toString());
  const cached = await cache.match(cacheKey);
  if (cached) return cached as unknown as Response;

  await ensureSchema(env);
  // List the current Congress, plus each older kept Congress once all of its
  // bills have loaded, so the menu never offers a half-empty Congress.
  const [current, ...older] = keptCongresses();
  const congresses = [current];
  for (const congress of older) {
    const row = await env.DB.prepare('SELECT value FROM sync_state WHERE key = ?')
      .bind(`backfill_offset_${congress}`)
      .first<{ value: string }>();
    if (row?.value === 'done') congresses.push(congress);
  }
  const { results: sponsors } = await env.DB.prepare(
    `SELECT id, name, state, party, chamber FROM legislators WHERE is_current = 1 ORDER BY name`
  ).all();
  // Only committees that have bills loaded so far. The committee tables may
  // not exist yet (they're created on the first successful setup), so an
  // error here just means no committees to show.
  let committees: unknown[] = [];
  try {
    ({ results: committees } = await env.DB.prepare(
      `SELECT code, name, chamber FROM committees c
       WHERE EXISTS (SELECT 1 FROM bill_committees bc WHERE bc.committee_code = c.code)
       ORDER BY chamber, name`
    ).all());
  } catch (err) {
    console.error('Committee list unavailable:', err);
  }
  const response = json(
    {
      congresses,
      statuses: STATUSES,
      chambers: ['House', 'Senate'],
      topics: POLICY_AREAS,
      sponsors,
      committees,
    },
    200,
    { 'Cache-Control': 'public, max-age=3600' }
  );
  ctx.waitUntil(cache.put(cacheKey, response.clone() as any));
  return response;
}

// One bill, with details fetched live from Congress.gov (sponsor, summary, etc.).
// The id must be one from cleanBillId.
async function getBill(id: string, env: Env, ctx: ExecutionContext, request: Request): Promise<Response> {
  const [congress, type, number] = id.split('-');

  // Reuse a recent answer so we don't call Congress.gov on every visit. One
  // copy per bill, whatever comes after "?" in the address.
  const cache = edgeCache();
  const cacheKey = new URL(`/api/bills/${id}`, request.url).toString();
  const cached = await cache?.match(cacheKey);
  if (cached) return cached;

  await ensureSchema(env);
  const row = await env.DB.prepare('SELECT * FROM bills WHERE id = ?').bind(id).first<any>();

  let details: any = null;
  let summary: { text: string; date: string; label: string } | null = null;
  // Someone opening very many bills at once gets the saved details instead.
  const mayLookUp = await mayDo(env, request, 'lookup');
  if (env.CONGRESS_API_KEY && mayLookUp) {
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

  if (!row && !details) return mayLookUp ? json({ error: 'Not found' }, 404) : tooMany();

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
    committee_reports: ((details?.committeeReports ?? []) as any[])
      .map((r) => String(r?.citation || ''))
      .filter(Boolean)
      .slice(0, 5),
    live: !!details,
  };

  const response = json({ bill }, 200, { 'Cache-Control': `public, max-age=${details ? 3600 : 60}` });
  if (details && cache) ctx.waitUntil(cache.put(cacheKey, response.clone()));
  // Opening a bill fetches its details anyway, so save its policy area for search.
  // Keep the official summary, so the question assistant can explain the bill.
  // The page doesn't need either, so both wait while background work is paused.
  if (details && row) {
    ctx.waitUntil(
      (async () => {
        if (await backgroundPaused(env)) return;
        await savePolicyArea(env, id, details.policyArea?.name);
        await addWrites(env, await saveOfficialSummary(env.DB, id, summary));
      })().catch((err) => console.error('Could not save bill details:', err))
    );
  }
  return response;
}


// ---------- Translations ----------
//
// Bill titles, latest actions and official summaries are translated with
// Cloudflare Workers AI the first time someone opens a bill in another
// language, then saved, so each bill is translated only once per language.
// The site's own words (menus, guides) are translated ahead of time in
// src/i18n and cost nothing here.

// Languages bills can be translated into, with the name the model is given.
// To add one, add it here and in src/i18n/languages.ts.
const TRANSLATION_LANGUAGES: Record<string, string> = {
  es: 'Spanish, in a neutral Latin American style used in the United States (español)',
  it: 'standard Italian (italiano), clear and plain, as Italian speakers living in the United States read it',
  'pt-BR': 'Brazilian Portuguese (português do Brasil)',
  'zh-Hans': 'Simplified Chinese (简体中文), written in standard Mandarin Chinese',
  'zh-Hant': 'Traditional Chinese (繁體中文), using the vocabulary used in Taiwan',
  vi: 'Vietnamese (Tiếng Việt), with all tone marks, in the style Vietnamese Americans read',
  tl: 'Tagalog (Filipino), in clear standard Tagalog as Filipino Americans read it',
  ar: 'Modern Standard Arabic (العربية), clear and plain, as Arabic speakers in the United States read it',
  fa: 'standard Persian (فارسی) in Persian script, clear and plain, as Persian speakers living in the United States read it, not Arabic and not Dari',
  fr: 'standard French (français), clear and plain, written so French speakers living in the United States read it easily',
  pl: 'standard Polish (polski), clear and plain, as Polish speakers living in the United States read it',
  ko: 'standard Korean (한국어) in the polite 합니다 style, clear and plain, as Korean Americans read it',
  pa: 'standard Punjabi (ਪੰਜਾਬੀ) in Gurmukhi script, clear and plain everyday Punjabi as Punjabi speakers living in the United States read it, never Shahmukhi and never Hindi',
  ru: 'standard Russian (русский), clear and plain, as Russian speakers living in the United States read it',
  ht: 'Haitian Creole (Kreyòl ayisyen), in standard Haitian Creole spelling as Haitians in the United States read it, never French',
  de: 'standard German (Deutsch), clear and plain, in the formal Sie form, as German speakers living in the United States read it',
  hi: 'standard Hindi (हिन्दी) in Devanagari script, clear and plain everyday Hindi as Hindi speakers living in the United States read it, not overly Sanskritized',
  ja: 'standard Japanese (日本語), clear and plain, in the polite です・ます form, as Japanese speakers living in the United States read it',
};

// Words each language should use for Congress, so bills match the site's own menus.
const TRANSLATION_TERMS: Record<string, string> = {
  ja:
    'Write natural Japanese with kanji, hiragana and katakana; never leave English words in the Japanese part except acronyms. ' +
    'Use these Japanese terms: bill = 法案; Act (in a name) = 法; committee = 委員会; subcommittee = 小委員会; ' +
    'House (of Representatives) = 下院; Senate = 上院; Congress = 連邦議会; Speaker of the House = 下院議長; ' +
    'sponsor = 提出者; cosponsor = 共同提出者; resolution = 決議; amendment = 修正; introduced = 提出; ' +
    'passed (a chamber) = 下院で可決 / 上院で可決; voice vote = 発声投票 (as in "上院で修正の上、発声投票により可決"); unanimous consent = 全会一致の同意; ' +
    'veteran(s) = 退役軍人; Department of Veterans Affairs (VA) = 退役軍人省 (VA). ' +
    'Military ranks in names are written in Japanese (Major = 少佐, Sergeant = 軍曹, Staff Sergeant = 二等軍曹), and people\'s names in katakana. ' +
    'Translate the meaning of every word of an Act\'s name into Japanese, ending in 法, keeping the year as written (2025年); never copy the English words of the name into the Japanese part, ' +
    'for example "Take Care of America\'s Veterans Act" = "米国退役軍人ケア法 (Take Care of America\'s Veterans Act)". ' +
    'When an Act\'s name starts with a person\'s name, the Act is named in their honor: write it as "<rank> <name>" + the Act name, for example "Major Richard Star Take Care of America\'s Veterans Act" = "リチャード・スター少佐米国退役軍人ケア法 (Major Richard Star Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, use ordinary digits 0-9, and write dollar amounts the Japanese way ($5 million = 500万ドル; $2 billion = 20億ドル).',
  hi:
    'Write in Devanagari script only; never write Hindi words in Latin letters, and never switch to Urdu script. ' +
    'Use these Hindi terms: bill = विधेयक; Act (in a name) = अधिनियम; committee = समिति; subcommittee = उपसमिति; ' +
    'House (of Representatives) = प्रतिनिधि सभा; Senate = सीनेट; Congress = कांग्रेस; Speaker of the House = प्रतिनिधि सभा के स्पीकर; ' +
    'veteran(s) = पूर्व सैनिक (never दिग्गज); Department of Veterans Affairs (VA) = पूर्व सैनिक मामलों का विभाग (VA); ' +
    'sponsor = प्रस्तावक; cosponsor = सह-प्रस्तावक; resolution = प्रस्ताव; amendment = संशोधन; introduced = पेश किया गया; ' +
    'passed (a chamber) = प्रतिनिधि सभा / सीनेट में पारित; voice vote = ध्वनि मत (as in "सीनेट में संशोधन के साथ ध्वनि मत से पारित"); unanimous consent = सर्वसम्मति; ' +
    'military ranks in names, like Major or Sergeant, are kept and written in Devanagari (Major = मेजर, Sergeant = सार्जेंट). ' +
    'Translate the meaning of every word of an Act\'s name into Hindi, ending in अधिनियम, keeping the year; write people\'s names and place names in Devanagari and keep acronyms as written; never copy the English words of the name into the Hindi part, ' +
    'for example "Take Care of America\'s Veterans Act" = "अमेरिका के पूर्व सैनिकों की देखभाल अधिनियम (Take Care of America\'s Veterans Act)". ' +
    'When an Act\'s name starts with a person\'s name, the Act is named in their honor: put the name first, for example "Major Richard Star Take Care of America\'s Veterans Act" = "मेजर रिचर्ड स्टार अमेरिका के पूर्व सैनिकों की देखभाल अधिनियम (Major Richard Star Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, use ordinary digits 0-9, and write dollar amounts in millions the plain way ($5 million = 50 लाख डॉलर; $2 billion = 2 अरब डॉलर).',
  de:
    'Use these German terms: bill = Gesetzentwurf; Act (in a name) = Gesetz; committee = Ausschuss; subcommittee = Unterausschuss; ' +
    'House (of Representatives) = Repräsentantenhaus; Senate = Senat; Congress = Kongress; Speaker of the House = Sprecher des Repräsentantenhauses; ' +
    'sponsor = Einbringer; cosponsor = Miteinbringer; resolution = Resolution; amendment = Änderungsantrag; introduced = eingebracht; ' +
    'passed (a chamber) = vom Repräsentantenhaus / vom Senat angenommen; voice vote = Abstimmung durch Zuruf (as in "Vom Senat mit einem Änderungsantrag durch Zuruf angenommen"); unanimous consent = einstimmige Zustimmung; ' +
    'military ranks in names, like Major or Sergeant, are kept and translated (Major = Major, Sergeant = Sergeant). ' +
    'Translate the meaning of every word of an Act\'s name into German, ending in Gesetz (or starting with Gesetz zu/über), keeping people\'s names, place names, acronyms and the year; never copy the English words of the name into the German part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Gesetz zur Versorgung der Veteranen Amerikas (Take Care of America\'s Veterans Act)". Use German quotation marks „ “. ' +
    'When an Act\'s name starts with a person\'s name, the Act is named in their honor: write it the German way with hyphens before Gesetz, never with "durch" or "von", for example "Major Richard Star Take Care of America\'s Veterans Act" = "Major-Richard-Star-Gesetz zur Versorgung der Veteranen Amerikas (Major Richard Star Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the German way ($5 million = 5 Millionen Dollar).',
  ht:
    'Write Haitian Creole (Kreyòl ayisyen), NOT French: use Kreyòl words and the official Kreyòl spelling (for example "pou", "nan", "ak", "yo", "sa a", "ki", "pa", "gen", "lajan"), never French words like "pour", "dans", "avec", "les", "le", "la", "des", "est". ' +
    'Use these Haitian Creole terms: bill = pwojè lwa; Act (in a name) = Lwa; committee = komisyon; subcommittee = soukomisyon; ' +
    'House (of Representatives) = Chanm Reprezantan (or Chanm nan); Senate = Sena; Congress = Kongrè; Speaker of the House = Prezidan Chanm nan; ' +
    'sponsor = otè; cosponsor = kootè; resolution = rezolisyon; amendment = amannman; introduced = prezante; ' +
    'passed (a chamber) = (Chanm nan / Sena a) vote l; voice vote = vòt pa vwa (as in "Sena a vote l ak yon amannman pa vòt pa vwa"); unanimous consent = konsantman inanim; ' +
    'military ranks in names, like Major or Sergeant, are kept and translated (Major = Majò, Sergeant = Sèjan). ' +
    'Translate the meaning of every word of an Act\'s name into Haitian Creole, starting with Lwa, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the Kreyòl part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Lwa pou pran swen veteran Amerik yo (Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the Kreyòl way ($5 million = 5 milyon dola).',
  ru:
    'Use these Russian terms: bill = законопроект; Act (in a name) = Закон; committee = комитет; subcommittee = подкомитет; ' +
    'House (of Representatives) = Палата представителей (or Палата); Senate = Сенат; Congress = Конгресс; Speaker of the House = спикер Палаты представителей; ' +
    'sponsor = автор; cosponsor = соавтор; resolution = резолюция; amendment = поправка; introduced = внесён; ' +
    'passed (a chamber) = принят (Палатой представителей / Сенатом); voice vote = устное голосование (as in "принят Сенатом с поправкой устным голосованием"); unanimous consent = единогласное согласие; ' +
    'military ranks in names, like Major or Sergeant, are kept and translated (Major = майор, Sergeant = сержант), and people\'s names are written in Cyrillic. ' +
    'Translate the meaning of every word of an Act\'s name into Russian, starting with Закон, keeping only acronyms in Latin letters; never copy the English words of the name into the Russian part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Закон о заботе о ветеранах Америки (Take Care of America\'s Veterans Act)". Use Russian quotation marks « ». ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the Russian way ($5 million = 5 млн долларов).',
  ko:
    'Use these Korean terms: bill = 법안; Act (in a name) = 법; committee = 위원회; subcommittee = 소위원회; ' +
    'House (of Representatives) = 하원; Senate = 상원; Congress = 의회; Speaker of the House = 하원의장; ' +
    'sponsor = 대표 발의자; cosponsor = 공동 발의자; resolution = 결의안; amendment = 수정안; introduced = 발의됨; ' +
    'passed (a chamber) = (하원/상원) 통과; voice vote = 구두 표결; unanimous consent = 만장일치 동의; ' +
    'military ranks in names, like Major or Sergeant, are kept and translated (Major = 소령, Sergeant = 병장 or 하사 as fits). ' +
    'Translate the meaning of every word of an Act\'s name into Korean, ending it in 법, keeping only people\'s names (written in Hangul), place names and acronyms; never copy the English words of the name into the Korean part, ' +
    'for example "Take Care of America\'s Veterans Act" = "미국 재향군인 돌봄법 (Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the Korean way ($5 million = 500만 달러).',
  fr:
    'Use these French terms: bill = projet de loi; Act (in a name) = Loi; committee = commission; subcommittee = sous-commission; ' +
    'House (of Representatives) = Chambre des représentants (or la Chambre); Senate = Sénat; Congress = Congrès; Speaker of the House = président de la Chambre; ' +
    'sponsor = auteur; cosponsor = coauteur; resolution = résolution; amendment = amendement; introduced = déposé; ' +
    'passed (a chamber) = adopté par (la Chambre / le Sénat); voice vote = vote à main levée; unanimous consent = consentement unanime; ' +
    'military ranks in names, like Major or Sergeant, are kept and translated. ' +
    'Translate the meaning of every word of an Act\'s name into French, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the French part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Loi pour prendre soin des anciens combattants américains (Take Care of America\'s Veterans Act)". Use French typography (« » quotes, a space before : ; ? !). ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the French way ($5 million = 5 millions de dollars).',
  pl:
    'Use these Polish terms: bill = projekt ustawy; Act (in a name) = Ustawa; committee = komisja; subcommittee = podkomisja; ' +
    'House (of Representatives) = Izba Reprezentantów (or Izba); Senate = Senat; Congress = Kongres; Speaker of the House = Spiker Izby Reprezentantów; ' +
    'sponsor = wnioskodawca; cosponsor = współwnioskodawca; resolution = rezolucja; amendment = poprawka; introduced = złożony; ' +
    'passed (a chamber) = przyjęty przez (Izbę / Senat); voice vote = głosowanie głosowe; unanimous consent = jednomyślna zgoda; ' +
    'veteran(s) = weterani; Department of Veterans Affairs (VA) = Departament ds. Weteranów (VA); military ranks in names, like Major or Sergeant, are kept and translated (Major = major, Sergeant = sierżant). ' +
    'Use correct Polish grammar and cases, with all Polish letters (ą, ć, ę, ł, ń, ó, ś, ź, ż). ' +
    'Translate the meaning of every word of an Act\'s name into Polish, starting with Ustawa, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the Polish part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Ustawa o opiece nad amerykańskimi weteranami (Take Care of America\'s Veterans Act)". Use Polish quotation marks („ ”). ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the Polish way ($5 million = 5 mln dolarów).',
  ar:
    'Use these Arabic terms: bill = مشروع قانون; Act (in a name) = قانون; committee = لجنة; subcommittee = لجنة فرعية; ' +
    'House (of Representatives) = مجلس النواب; Senate = مجلس الشيوخ; Congress = الكونغرس; Speaker of the House = رئيس مجلس النواب; ' +
    'sponsor = مقدّم المشروع; cosponsor = مشارك في تقديم المشروع; resolution = قرار; amendment = تعديل; ' +
    'passed (a chamber) = أقرّه (المجلس), as in "أقرّه مجلس الشيوخ"; military ranks in names, like Major or Sergeant, are kept and translated. ' +
    'Translate an Act\'s name starting with قانون. Keep bill numbers (like H.R. 1234), dollar amounts and U.S. Code citations exactly as written, ' +
    'and write numbers with Western digits (0-9), not Arabic-Indic digits.',
  fa:
    'Write Persian with Persian letters (ی and ک, never Arabic ي and ك) and use the zero-width non-joiner where Persian spelling needs it (می‌شود, لایحه‌ها). ' +
    'Use these Persian terms: bill = لایحه; Act (in a name) = قانون; committee = کمیته; subcommittee = کمیتهٔ فرعی; ' +
    'House (of Representatives) = مجلس نمایندگان; Senate = سنا; Congress = کنگره; Speaker of the House = رئیس مجلس نمایندگان; ' +
    'sponsor = پیشنهاددهنده; cosponsor = هم‌پیشنهاددهنده; resolution = قطعنامه; amendment = اصلاحیه; introduced = ارائه شد; ' +
    'passed (a chamber) = تصویب شد, as in "در سنا تصویب شد"; voice vote = رأی‌گیری شفاهی; unanimous consent = رضایت همگانی; ' +
    'veteran(s) = کهنه‌سربازان; Department of Veterans Affairs (VA) = وزارت امور کهنه‌سربازان (VA); military ranks in names, like Major or Sergeant, are kept and translated (Major = سرگرد, Sergeant = گروهبان). ' +
    'Translate the meaning of every word of an Act\'s name into Persian, starting with قانون, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the Persian part, ' +
    'for example "Take Care of America\'s Veterans Act" = "قانون مراقبت از کهنه‌سربازان آمریکا (Take Care of America\'s Veterans Act)". Use Persian quotation marks (« »). ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, use Gregorian dates, never the Iranian calendar, write numbers with Western digits (0-9), not Persian digits, and write dollar amounts the Persian way ($5 million = 5 میلیون دلار).',
  'zh-Hans':
    'Use these Simplified Chinese terms: bill = 法案; committee = 委员会; subcommittee = 小组委员会; ' +
    'House (of Representatives) = 众议院; Senate = 参议院; Speaker of the House = 众议院议长; ' +
    'sponsor = 提案人; cosponsor = 联署人; resolution = 决议案; amendment = 修正案. ' +
    'Translate an Act\'s name ending in 法案 and use full-width Chinese punctuation, but put the English name in ordinary parentheses.',
  'zh-Hant':
    'Use these Traditional Chinese terms: bill = 法案; committee = 委員會; subcommittee = 小組委員會; ' +
    'House (of Representatives) = 眾議院; Senate = 參議院; Speaker of the House = 眾議院議長; ' +
    'sponsor = 提案人; cosponsor = 連署人; resolution = 決議案; amendment = 修正案. ' +
    'Write only Traditional characters, never Simplified. ' +
    'Translate an Act\'s name ending in 法案 and use full-width Chinese punctuation, but put the English name in ordinary parentheses.',
  pa:
    'Write in Gurmukhi script only; never write Punjabi words in Latin letters, Devanagari or Shahmukhi, and end sentences with the danda (।). ' +
    'Use these Punjabi terms: bill = ਬਿੱਲ; Act (in a name) = ਐਕਟ; committee = ਕਮੇਟੀ; subcommittee = ਸਬ-ਕਮੇਟੀ; ' +
    'House (of Representatives) = ਪ੍ਰਤੀਨਿਧੀ ਸਭਾ; Senate = ਸੈਨੇਟ; Congress = ਕਾਂਗਰਸ; Speaker of the House = ਪ੍ਰਤੀਨਿਧੀ ਸਭਾ ਦੇ ਸਪੀਕਰ; ' +
    'sponsor = ਪੇਸ਼ ਕਰਨ ਵਾਲਾ ਮੈਂਬਰ; cosponsor = ਸਹਿ-ਪ੍ਰਸਤਾਵਕ; resolution = ਮਤਾ; amendment = ਸੋਧ; introduced = ਪੇਸ਼ ਕੀਤਾ ਗਿਆ; ' +
    'passed (a chamber) = ਪਾਸ ਕੀਤਾ, as in "ਸੈਨੇਟ ਨੇ ਪਾਸ ਕੀਤਾ"; voice vote = ਜ਼ੁਬਾਨੀ ਵੋਟ; unanimous consent = ਸਰਬਸੰਮਤੀ; ' +
    'veteran(s) = ਸਾਬਕਾ ਫ਼ੌਜੀ; Department of Veterans Affairs (VA) = ਸਾਬਕਾ ਫ਼ੌਜੀ ਮਾਮਲਿਆਂ ਦਾ ਵਿਭਾਗ (VA); military ranks in names, like Major or Sergeant, are written in Gurmukhi (ਮੇਜਰ, ਸਾਰਜੈਂਟ). ' +
    'Translate the meaning of every word of an Act\'s name into Punjabi, ending with ਐਕਟ, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the Punjabi part, ' +
    'for example "Take Care of America\'s Veterans Act" = "ਅਮਰੀਕਾ ਦੇ ਸਾਬਕਾ ਫ਼ੌਜੀਆਂ ਦੀ ਦੇਖਭਾਲ ਐਕਟ (Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, use ordinary digits 0-9, not Gurmukhi digits, and write dollar amounts in millions and billions (ਮਿਲੀਅਨ, ਬਿਲੀਅਨ), not lakhs or crores, for example $5 million = 5 ਮਿਲੀਅਨ ਡਾਲਰ.',
  vi:
    'Use these Vietnamese terms: bill = dự luật; Act = Đạo luật; committee = ủy ban; subcommittee = tiểu ban; ' +
    'House (of Representatives) = Hạ viện; Senate = Thượng viện; Congress = Quốc hội; Speaker of the House = Chủ tịch Hạ viện; ' +
    'Representative = dân biểu; Senator = thượng nghị sĩ; sponsor = người đề xuất; cosponsor = người đồng đề xuất; ' +
    'resolution = nghị quyết; amendment = sửa đổi (tu chính án for the Constitution). ' +
    'Always write every Vietnamese tone mark and accent.',
  tl:
    'Use these Tagalog terms: bill = panukalang batas; Act = Batas; committee = komite; subcommittee = subkomite; ' +
    'House (of Representatives) = Kapulungan ng mga Kinatawan; Senate = Senado; Congress = Kongreso; ' +
    'Speaker of the House = Speaker ng Kapulungan; sponsor = may-akda; cosponsor = kapwa may-akda; ' +
    'resolution = resolusyon; amendment = susog. Translate an Act\'s name into Tagalog, usually starting with "Batas", ' +
    'for example "Batas sa Malinis na Hangin (Clean Air Act)". Inside sentences, common English technical terms may stay in English, as Filipinos write them.',
  es:
    'Use these Spanish terms: bill = proyecto de ley; committee = comité; subcommittee = subcomité; ' +
    'House (of Representatives) = Cámara (de Representantes); Senate = Senado; Speaker of the House = Presidente de la Cámara; ' +
    'sponsor = autor; cosponsor = coautor; Act = Ley; resolution = resolución; amendment = enmienda.',
  it:
    'Use these Italian terms: bill = proposta di legge; Act (in a name) = Legge; committee = commissione; subcommittee = sottocommissione; ' +
    'House (of Representatives) = Camera dei Rappresentanti (or la Camera); Senate = Senato; Congress = Congresso; Speaker of the House = presidente della Camera; ' +
    'sponsor = proponente; cosponsor = co-proponente; resolution = risoluzione; amendment = emendamento; introduced = presentata; ' +
    'passed (a chamber) = approvata da (la Camera / il Senato); voice vote = votazione a voce; unanimous consent = consenso unanime; ' +
    'veteran(s) = veterani; Department of Veterans Affairs (VA) = Dipartimento per gli Affari dei Veterani (VA); military ranks in names, like Major or Sergeant, are kept and translated (Major = maggiore, Sergeant = sergente). ' +
    'Translate the meaning of every word of an Act\'s name into Italian, starting with Legge, keeping only people\'s names, place names and acronyms; never copy the English words of the name into the Italian part, ' +
    'for example "Take Care of America\'s Veterans Act" = "Legge per l\'assistenza ai veterani americani (Take Care of America\'s Veterans Act)". ' +
    'Keep bill numbers (like H.R. 1234) and U.S. Code citations exactly as written, and write dollar amounts the Italian way ($5 million = 5 milioni di dollari).',
  'pt-BR':
    'Use these Brazilian Portuguese terms: bill = projeto de lei; committee = comissão; subcommittee = subcomissão; ' +
    'House (of Representatives) = Câmara (dos Representantes); Senate = Senado; Speaker of the House = Presidente da Câmara; ' +
    'sponsor = autor; cosponsor = coautor; Act = Lei; resolution = resolução; amendment = emenda.',
};

// Google's Gemma 4 on Workers AI. It's on the free plan, and it can be told
// exactly which variety of a language to use.
const TRANSLATION_MODEL = '@cf/google/gemma-4-26b-a4b-it';
// What that model costs, in Cloudflare's "neurons" per million tokens.
const NEURONS_PER_M_INPUT = 9091;
const NEURONS_PER_M_OUTPUT = 27273;
// The free plan includes 10,000 neurons a day for the whole account, reset at
// midnight UTC (4 PM Pacific). Translating stops for the day at this share,
// and bills show in English until the reset. The other 4,000 are the
// question assistant's (assistant/src/policy_assistant/budget.py).
const DAILY_TRANSLATION_NEURONS = 6000;
const DAILY_ASSISTANT_NEURONS = 4000;
// Plain-language explainers come out of the translation share, up to this
// much a day, so translations always keep at least 4,500.
const DAILY_EXPLAINER_NEURONS = 1500;
// The longest official summaries (huge spending bills) could use most of a
// day's allowance on their own, so those stay in English.
const MAX_SUMMARY_CHARS = 12000;
const MAX_IDS_PER_LOOKUP = 60;

function neuronsKey(date = new Date()) {
  return `neurons_${date.toISOString().slice(0, 10)}`;
}

// Usage this Worker couldn't save (for example when the database has hit its
// daily write limit), so the budget still holds while that lasts.
const unsavedNeurons: Record<string, number> = {};

async function neuronsToday(env: Env): Promise<number> {
  const key = neuronsKey();
  let saved = 0;
  try {
    saved = Number(await getState(env, key)) || 0;
  } catch (err) {
    console.error('Could not read translation usage:', err);
  }
  return saved + (unsavedNeurons[key] || 0);
}

// Adds to today's total and, when given, to that language's share of it
// (key "neurons_YYYY-MM-DD:lang"), which the usage page shows.
async function addNeurons(env: Env, n: number, lang?: string) {
  const amount = Math.ceil(n);
  if (amount <= 0) return;
  const key = neuronsKey();
  const upsert = `INSERT INTO sync_state (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = CAST(CAST(value AS INTEGER) + ? AS TEXT)`;
  try {
    const statements = [env.DB.prepare(upsert).bind(key, String(amount), amount)];
    if (lang) statements.push(env.DB.prepare(upsert).bind(`${key}:${lang}`, String(amount), amount));
    await env.DB.batch(statements);
  } catch (err) {
    console.error('Could not save translation usage:', err);
    unsavedNeurons[key] = (unsavedNeurons[key] || 0) + amount;
  }
}

// The site owner is the account named in the OWNER_EMAIL secret (an email
// address the owner has verified, or a Firebase account ID).
function isOwner(user: { uid: string; email?: string; emailVerified?: boolean }, env: Env): boolean {
  const owner = (env.OWNER_EMAIL || '').trim().toLowerCase();
  return (
    !!owner &&
    (user.uid.toLowerCase() === owner || (!!user.emailVerified && (user.email || '').toLowerCase() === owner))
  );
}

// GET /api/admin/usage
// Today's translation use for the site owner only: the total, each
// language's share, and the last 7 days. One small indexed read of
// sync_state, so opening it costs next to nothing.
async function getTranslationUsage(request: Request, env: Env): Promise<Response> {
  const noStore = { 'Cache-Control': 'private, no-store' };
  const user = await getUser(request, env);
  if (!user) return json({ error: 'Please sign in.' }, 401, noStore);
  const owner = (env.OWNER_EMAIL || '').trim().toLowerCase();
  if (!isOwner(user, env)) {
    return json({ error: 'not_owner', owner_set: !!owner, your_id: user.uid }, 403, noStore);
  }

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 6 * 86400000);
  await ensureSchema(env);
  const rows =
    (
      await env.DB.prepare('SELECT key, value FROM sync_state WHERE key >= ? AND key <= ?')
        .bind(neuronsKey(weekAgo), `${neuronsKey(now)};`)
        .all<{ key: string; value: string }>()
    ).results || [];

  const todayKey = neuronsKey(now);
  const days: Record<string, number> = {};
  const byLanguage: Record<string, number> = {};
  for (const r of rows) {
    const value = Number(r.value) || 0;
    const [dayKey, lang] = r.key.split(':');
    if (lang) {
      if (dayKey === todayKey) byLanguage[lang] = value;
    } else {
      days[dayKey.slice('neurons_'.length)] = value;
    }
  }
  const today = (days[todayKey.slice('neurons_'.length)] || 0) + (unsavedNeurons[todayKey] || 0);
  const assistant = await getAssistantUsage(env, now);
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));

  return json(
    {
      today,
      cap: DAILY_TRANSLATION_NEURONS,
      free_limit: 10000,
      resets_at: reset.toISOString(),
      by_language: byLanguage,
      days: Object.entries(days)
        .map(([date, used]) => ({ date, used }))
        .sort((a, b) => a.date.localeCompare(b.date)),
      assistant,
    },
    200,
    noStore
  );
}

// The question assistant's counters for the last 7 days, written by the
// Python Worker in assistant/src/policy_assistant/budget.py.
async function getAssistantUsage(env: Env, now: Date) {
  const dates = Array.from({ length: 7 }, (_, i) =>
    new Date(now.getTime() - (6 - i) * 86400000).toISOString().slice(0, 10)
  );
  const names = ['neurons', 'questions', 'usd'];
  const keys = dates.flatMap((d) => names.map((n) => `assistant_${n}_${d}`));
  const rows =
    (
      await env.DB.prepare(`SELECT key, value FROM sync_state WHERE key IN (${keys.map(() => '?').join(',')})`)
        .bind(...keys)
        .all<{ key: string; value: string }>()
    ).results || [];
  const values = new Map(rows.map((r) => [r.key, Number(r.value) || 0]));
  const day = (d: string) => ({
    date: d,
    used: values.get(`assistant_neurons_${d}`) || 0,
    questions: values.get(`assistant_questions_${d}`) || 0,
    claude_usd: (values.get(`assistant_usd_${d}`) || 0) / 1_000_000,
  });
  const today = day(dates[dates.length - 1]);
  return {
    enabled: !!env.ASSISTANT,
    today: today.used,
    cap: DAILY_ASSISTANT_NEURONS,
    questions: today.questions,
    claude_usd: today.claude_usd,
    days: dates.map(day),
  };
}

// ---------- Question assistant ----------

const ASSISTANT_LANGS = new Set([
  'en', 'es', 'it', 'pt-BR', 'zh-Hans', 'zh-Hant', 'vi', 'tl', 'ar', 'fa',
  'fr', 'pl', 'ko', 'pa', 'ru', 'ht', 'de', 'hi', 'ja',
]);

// GET /api/assistant/status: whether to show the chat button.
function getAssistantStatus(env: Env): Response {
  return json({ enabled: !!env.ASSISTANT }, 200, { 'Cache-Control': 'public, max-age=300' });
}

// POST /api/assistant: checks the question, applies the per-visitor pause,
// and passes it to the Python assistant Worker.
async function askAssistant(request: Request, env: Env): Promise<Response> {
  const noStore = { 'Cache-Control': 'no-store' };
  if (!env.ASSISTANT) return json({ kind: 'resting' }, 200, noStore);
  let body: { question?: unknown; lang?: unknown; bill_id?: unknown; issue_id?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ kind: 'error' }, 400, noStore);
  }
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > 500) return json({ kind: 'error' }, 400, noStore);

  if (!(await withinLimit(env.ASSISTANT_LIMITER, request, 'assistant'))) return json({ kind: 'slow_down' }, 429, noStore);
  // The day's questions open up over the day, so one person can't use them
  // all at once. Once the whole share is gone, the assistant says it's resting.
  const used = Number(await getState(env, `assistant_neurons_${new Date().toISOString().slice(0, 10)}`).catch(() => null)) || 0;
  if (used < DAILY_ASSISTANT_NEURONS && used >= openByNow(DAILY_ASSISTANT_NEURONS)) return json({ kind: 'slow_down' }, 429, noStore);

  const payload = {
    question,
    lang: typeof body.lang === 'string' && ASSISTANT_LANGS.has(body.lang) ? body.lang : 'en',
    bill_id: typeof body.bill_id === 'string' ? cleanBillId(body.bill_id) : null,
    // The Issues page the reader is on, like "medicare-for-all".
    issue_id: typeof body.issue_id === 'string' && /^[a-z0-9-]{1,60}$/.test(body.issue_id) ? body.issue_id : null,
    history: Array.isArray(body.history) ? body.history.slice(-6) : [],
  };
  try {
    const reply = await env.ASSISTANT.fetch('https://assistant/ask', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await reply.json();
    return json(data, 200, noStore);
  } catch (error) {
    console.error('assistant error', error);
    return json({ kind: 'error' }, 502, noStore);
  }
}

type TranslatableField = 'title' | 'latest_action' | 'summary';

class TranslationLimitError extends Error {}

// Pulls the JSON object out of the model's answer, even if it wrapped it in
// a code block or added a sentence around it.
function parseModelJson(text: string): Record<string, unknown> | null {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(text.slice(start, end + 1));
    return value && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

// True when the model gave back the English title instead of translating it:
// alone, as "English (English)", or with only a word like "Loi" put in front
// ("Loi Take Care Act (Take Care Act)"). Such titles are shown in plain
// English and translated again the next time someone opens the bill.
function titleLeftInEnglish(translated: string, english: string): boolean {
  const t = translated.trim();
  const e = english.trim();
  if (!e) return false;
  if (t === e || t === `${e} (${e})`) return true;
  const withoutEnglishName = t.endsWith(`(${e})`) ? t.slice(0, -(e.length + 2)).trim() : t;
  return withoutEnglishName.includes(e);
}

async function translateFields(
  env: Env,
  lang: string,
  fields: Partial<Record<TranslatableField, string>>
): Promise<{ out: Partial<Record<TranslatableField, string>>; neurons: number }> {
  const languageName = TRANSLATION_LANGUAGES[lang];
  const system =
    `You translate United States legislative text from English into ${languageName} for a nonpartisan civic education website. ` +
    'Translate accurately and neutrally, in clear everyday language, without adding, removing or explaining anything. ' +
    'Keep bill numbers (like H.R. 1234 or S. 56), public law numbers, dates, dollar amounts, U.S. Code citations and people\'s names exactly as written. ' +
    'Translate the names of committees and agencies. ' +
    '"Ranking Member" is the most senior member of the minority party on a committee; translate it with that meaning. ' +
    'Always translate a bill\'s title, including the name of an Act, and then add the original English name of the Act in parentheses so readers can find it, ' +
    'for example "Lei do Ar Limpo (Clean Air Act)". If the name is an acronym (like the READ Act), keep the acronym. ' +
    (TRANSLATION_TERMS[lang] ? TRANSLATION_TERMS[lang] + ' ' : '') +
    'Reply with only a JSON object that has exactly the same keys as the input and the translated text as each value.';
  let result: any;
  try {
    result = await (env.AI as any).run(TRANSLATION_MODEL, {
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: JSON.stringify(fields) },
      ],
      temperature: 0.2,
      max_completion_tokens: 6000,
      chat_template_kwargs: { enable_thinking: false },
    });
  } catch (err: any) {
    const message = String(err?.message || err);
    // 3036: the account's free daily allowance is used up.
    if (/3036|daily free allocation|neurons/i.test(message)) throw new TranslationLimitError(message);
    throw err;
  }

  const text: string = result?.choices?.[0]?.message?.content ?? result?.response ?? '';
  const usage = result?.usage;
  const inputTokens = Number(usage?.prompt_tokens) || Math.ceil((system.length + JSON.stringify(fields).length) / 3.5);
  const outputTokens = Number(usage?.completion_tokens) || Math.ceil(text.length / 3);
  const neurons = (inputTokens * NEURONS_PER_M_INPUT + outputTokens * NEURONS_PER_M_OUTPUT) / 1_000_000;

  const parsed = parseModelJson(text);
  const out: Partial<Record<TranslatableField, string>> = {};
  for (const key of Object.keys(fields) as TranslatableField[]) {
    const value = parsed?.[key];
    if (typeof value === 'string' && value.trim()) out[key] = value.trim();
  }
  if (out.title && fields.title && titleLeftInEnglish(out.title, fields.title)) out.title = fields.title;
  return { out, neurons };
}

// The model sometimes slips a Latin letter that looks the same (like "a" or
// "o") into a Russian word, as in "Старa". It reads fine but breaks search and
// screen readers, so in Cyrillic text swap such letters for their Cyrillic twins.
const CYRILLIC_LANGUAGES = new Set(['ru']);
const LATIN_TO_CYRILLIC: Record<string, string> = {
  a: 'а', c: 'с', e: 'е', o: 'о', p: 'р', x: 'х', y: 'у',
  A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х',
};
function fixMixedScript(lang: string, text: string): string {
  if (!CYRILLIC_LANGUAGES.has(lang) || !text) return text;
  return text.replace(/[\p{L}]+/gu, (word) =>
    /\p{Script=Cyrillic}/u.test(word) && /[A-Za-z]/.test(word)
      ? word.replace(/[A-Za-z]/g, (ch) => LATIN_TO_CYRILLIC[ch] ?? ch)
      : word
  );
}
function tidyTranslation(lang: string, fields: Partial<Record<TranslatableField, string>>) {
  const out: Partial<Record<TranslatableField, string>> = {};
  for (const [key, value] of Object.entries(fields) as [TranslatableField, string][]) {
    let text = fixMixedScript(lang, value);
    // Punjabi: Gurmukhi digits become 0-9 to match bill numbers.
    if (lang === 'pa' && text) text = text.replace(/[੦-੯]/g, (d) => String(d.charCodeAt(0) - 0x0a66));
    // Now and then the model slips a letter from an unrelated script into Punjabi or Hindi
    // (once Burmese ဦး in place of ਤਰਜੀਹੀ, "priority"). Keep only the language's own script and Latin.
    if ((lang === 'pa' || lang === 'hi') && text) {
      if (lang === 'pa') text = text.replace(/ဦး\s*ਲੰਘਣ/g, 'ਤਰਜੀਹੀ');
      const own = lang === 'pa' ? /\p{Script=Gurmukhi}/u : /\p{Script=Devanagari}/u;
      text = text.replace(/[\p{L}\p{M}]/gu, (ch) => (own.test(ch) || /\p{Script=Latin}/u.test(ch) || /\p{Script=Inherited}/u.test(ch) ? ch : ''));
    }
    // Polish: "voice vote" sometimes comes out word for word as "głosowanie głosowe"; the usual term is "głosowanie przez aklamację".
    if (lang === 'pl' && text) text = text.replace(/w głosowaniu głosowym/g, 'przez aklamację').replace(/głosowani(e|a|u|em) głosow(?:ego|ym|e)\b/g, 'głosowani$1 przez aklamację');
    // Early Russian translations rendered "voice vote" word for word.
    if (lang === 'ru' && text) text = text.replace(/путем голосования с голоса/g, 'устным голосованием').replace(/голосования с голоса/g, 'устного голосования');
    // The model sometimes writes veterans as दिग्गज ("stalwarts"); the right word is पूर्व सैनिक.
    if (lang === 'hi' && text) text = text.replace(/दिग्गजों के मामलों के विभाग/g, 'पूर्व सैनिक मामलों के विभाग').replace(/दिग्गजों/g, 'पूर्व सैनिकों').replace(/दिग्गज/g, 'पूर्व सैनिक');
    // Farsi: Persian letters, not the Arabic look-alikes, and Western digits to match bill numbers.
    if (lang === 'fa' && text) text = text.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
    out[key] = text;
  }
  return out;
}

// GET /api/bills/:id/translation?lang=pt-BR
// Answers with the bill's translated title, latest action and summary. Uses
// the saved translation when the English hasn't changed; otherwise
// translates what's new and saves it.
async function getBillTranslation(id: string, request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const lang = new URL(request.url).searchParams.get('lang') || '';
  if (!TRANSLATION_LANGUAGES[lang]) return json({ error: 'Unknown language' }, 400);
  const noStore = { 'Cache-Control': 'no-store' };

  // The English version, from the same cache the bill page uses.
  const englishResponse = await getBill(id, env, ctx, request);
  if (!englishResponse.ok) return englishResponse;
  const bill: any = ((await englishResponse.json()) as any).bill;

  const source: Record<TranslatableField, string> = {
    title: bill?.title || '',
    latest_action: bill?.latest_action || '',
    summary: bill?.official_summary?.text || '',
  };
  const summaryTooLong = source.summary.length > MAX_SUMMARY_CHARS;

  await ensureSchema(env);
  let row: any = null;
  try {
    row = await env.DB.prepare('SELECT * FROM bill_translations WHERE bill_id = ? AND lang = ?')
      .bind(id, lang)
      .first<any>();
  } catch (err) {
    // The table may not exist yet if the database refused to create it today.
    console.error('Could not read saved translation:', err);
  }

  // Saved translations that still match today's English.
  const current: Partial<Record<TranslatableField, string>> = {};
  if (row?.title && row.source_title === source.title && !titleLeftInEnglish(row.title, source.title)) current.title = row.title;
  if (row?.latest_action && row.source_action === source.latest_action) current.latest_action = row.latest_action;
  if (row?.summary && row.source_summary === source.summary) current.summary = row.summary;

  const needed: Partial<Record<TranslatableField, string>> = {};
  for (const key of ['title', 'latest_action', 'summary'] as TranslatableField[]) {
    if (!source[key] || current[key]) continue;
    if (key === 'summary' && summaryTooLong) continue;
    needed[key] = source[key];
  }

  const answer = (status: string, headers: Record<string, string> = noStore) =>
    json({ status, lang, ...tidyTranslation(lang, current), summary_too_long: summaryTooLong }, 200, headers);

  if (Object.keys(needed).length === 0) return answer('ok', { 'Cache-Control': 'public, max-age=300' });
  if (!env.AI) return answer('unavailable');
  if (isCrawler(request)) return answer('limit'); // Nothing new is translated for search engines.
  const used = await neuronsToday(env);
  if (used >= DAILY_TRANSLATION_NEURONS) return answer('limit');
  // "error" shows as "couldn't be translated right now, please try again later".
  if (used >= openByNow(DAILY_TRANSLATION_NEURONS) || !(await mayDo(env, request, 'ai'))) return answer('error');

  let translated: Partial<Record<TranslatableField, string>>;
  try {
    const result = await translateFields(env, lang, needed);
    translated = result.out;
    await addNeurons(env, result.neurons, lang);
  } catch (err) {
    if (err instanceof TranslationLimitError) {
      // Cloudflare says the allowance is gone; stop trying until tomorrow.
      await addNeurons(env, DAILY_TRANSLATION_NEURONS);
      return answer('limit');
    }
    console.error('Translation failed:', err);
    return json(
      { status: 'error', lang, ...tidyTranslation(lang, current), summary_too_long: summaryTooLong, reason: String(err).slice(0, 200) },
      200,
      noStore
    );
  }

  Object.assign(current, translated);
  if (Object.keys(translated).length > 0) {
    const keep = (key: TranslatableField, sourceKey: string) =>
      translated[key] ? [source[key], translated[key]] : [row?.[sourceKey] ?? null, row?.[key] ?? null];
    const [sourceTitle, title] = keep('title', 'source_title');
    const [sourceAction, action] = keep('latest_action', 'source_action');
    const [sourceSummary, summary] = keep('summary', 'source_summary');
    try {
      await env.DB.prepare(
        `INSERT INTO bill_translations
           (bill_id, lang, source_title, title, source_action, latest_action, source_summary, summary, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(bill_id, lang) DO UPDATE SET
           source_title = excluded.source_title, title = excluded.title,
           source_action = excluded.source_action, latest_action = excluded.latest_action,
           source_summary = excluded.source_summary, summary = excluded.summary,
           updated_at = excluded.updated_at`
      )
        .bind(id, lang, sourceTitle, title, sourceAction, action, sourceSummary, summary, new Date().toISOString())
        .run();
    } catch (err) {
      // Still show the translation; it just isn't saved for the next reader.
      console.error('Could not save translation:', err);
    }
  }
  const complete = Object.keys(needed).every((key) => translated[key as TranslatableField]);
  return answer(complete ? 'ok' : 'error');
}

// ---------- Plain-language explainers ----------

function explainerDeps(env: Env): ExplainerDeps {
  return {
    db: env.DB,
    runModel: async (system, user, maxTokens) => {
      let result: any;
      try {
        result = await (env.AI as any).run(TRANSLATION_MODEL, {
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
          temperature: 0.1,
          max_completion_tokens: maxTokens,
          chat_template_kwargs: { enable_thinking: false },
        });
      } catch (err: any) {
        const message = String(err?.message || err);
        if (/3036|daily free allocation|neurons/i.test(message)) throw new TranslationLimitError(message);
        throw err;
      }
      const text: string = result?.choices?.[0]?.message?.content ?? result?.response ?? '';
      const inputTokens = Number(result?.usage?.prompt_tokens) || Math.ceil((system.length + user.length) / 3.5);
      const outputTokens = Number(result?.usage?.completion_tokens) || Math.ceil(text.length / 3);
      return { text, neurons: (inputTokens * NEURONS_PER_M_INPUT + outputTokens * NEURONS_PER_M_OUTPUT) / 1_000_000 };
    },
    canSpend: async (estimate) => {
      if (!env.AI) return false;
      if ((await neuronsToday(env)) + estimate > openByNow(DAILY_TRANSLATION_NEURONS)) return false;
      const share = Number(await getState(env, `${neuronsKey()}:explain`).catch(() => null)) || 0;
      return share + estimate <= DAILY_EXPLAINER_NEURONS;
    },
    spend: async (n) => {
      await addNeurons(env, n, 'explain');
      await addWrites(env, 2);
    },
    congressGet: (path) => congressGet(env, path),
    fetchText: async (url) => {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'PolicyExplained/1.0 (+https://policyexplained.org)' },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`${url} returned ${res.status}`);
      return res.text();
    },
  };
}

// GET /api/bills/:id/explainer?lang=pt-BR
// The bill in plain words, written by AI once from the official summary and
// saved, and, when a committee report has both, what the majority and the
// minority say about it. In another language, both come translated.
// status: "ok"; "limit" when today's AI share is used up; "none" when there
// is no official summary yet; "error".
async function getBillExplainer(id: string, request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const lang = new URL(request.url).searchParams.get('lang') || 'en';
  if (lang !== 'en' && !TRANSLATION_LANGUAGES[lang]) return json({ error: 'Unknown language' }, 400);
  const noStore = { 'Cache-Control': 'no-store' };

  const billResponse = await getBill(id, env, ctx, request);
  if (!billResponse.ok) return billResponse;
  const bill: any = ((await billResponse.json()) as any).bill;

  await ensureSchema(env);
  await ensureExplainerSchema(env.DB);
  let row: any = await env.DB.prepare('SELECT * FROM bill_explainers WHERE bill_id = ?').bind(id).first<any>();

  // The official summary as Congress.gov has it now, or the saved one if
  // Congress.gov couldn't be reached.
  let crs: string = bill?.official_summary?.text || '';
  if (bill?.live !== false && (!row || (row.crs_text || '') !== crs)) {
    await addWrites(env, await saveOfficialSummary(env.DB, id, bill.official_summary));
    row = { ...(row || {}), crs_text: crs || null };
  } else if (bill?.live === false) {
    crs = row?.crs_text || '';
  }

  const deps = explainerDeps(env);
  let status = crs ? 'ok' : 'none';
  let plain: string | null = crs && row?.plain_text && row.plain_source === plainSource(crs) ? row.plain_text : null;
  // Search engines see what's saved; only readers' visits use the AI allowance.
  const crawler = isCrawler(request);
  // Asked at most once a visit, and only when something new has to be written.
  let aiAllowed: Promise<boolean> | null = null;
  const mayUseAi = () => (aiAllowed ??= mayDo(env, request, 'ai'));
  if (crs && !plain && crawler) status = 'limit';
  if (crs && !plain && !crawler) {
    try {
      if ((await deps.canSpend(PLAIN_NEURONS_ESTIMATE)) && (await mayUseAi())) plain = await makePlain(deps, id, crs);
      else status = 'limit';
      if (plain) await addWrites(env, 1);
    } catch (err) {
      if (err instanceof TranslationLimitError) {
        await addNeurons(env, DAILY_TRANSLATION_NEURONS);
        status = 'limit';
      } else {
        console.error('Plain version failed:', err);
        status = 'error';
      }
    }
  }

  // Both sides: worked out after the answer, the first time, so the page
  // doesn't wait on a long report.
  const citations: string[] = Array.isArray(bill?.committee_reports) ? bill.committee_reports : [];
  const sidesPending = citations.length > 0 && bill?.live !== false && sidesNeeded(row);
  if (sidesPending && env.AI && !crawler && (await mayUseAi())) {
    ctx.waitUntil(
      makeSides(deps, id, citations)
        .then(() => addWrites(env, 2))
        .catch((err) => console.error('Both sides failed:', err))
    );
  }
  const sides = readSides(row);
  const report = sides && row?.sides_source ? { citation: row.sides_source, url: reportUrl(row.sides_source) } : null;

  const body: Record<string, unknown> = { status, lang: 'en', plain, sides, report, sides_pending: sidesPending };

  if (lang !== 'en' && (plain || sides)) {
    const fields = flatten(plain, sides);
    const source = `t2|${fingerprint(JSON.stringify(fields))}`;
    const saved: any = await env.DB.prepare('SELECT * FROM explainer_translations WHERE bill_id = ? AND lang = ?')
      .bind(id, lang)
      .first<any>();
    let translated: Record<string, string> | null = null;
    if (saved?.source === source) {
      try {
        translated = { ...(JSON.parse(saved.sides_json || '{}') as Record<string, string>), ...(saved.plain ? { plain: saved.plain } : {}) };
      } catch {
        translated = null;
      }
    }
    if (!translated && env.AI && !crawler && (await neuronsToday(env)) < openByNow(DAILY_TRANSLATION_NEURONS) && (await mayUseAi())) {
      try {
        const result = await translateFields(env, lang, fields as any);
        await addNeurons(env, result.neurons, lang);
        const out = tidyTranslation(lang, result.out as any) as Record<string, string>;
        if (Object.keys(out).length) {
          translated = out;
          const { plain: tPlain, ...rest } = out;
          await env.DB.prepare(
            `INSERT INTO explainer_translations (bill_id, lang, source, plain, sides_json, updated_at) VALUES (?, ?, ?, ?, ?, ?)
             ON CONFLICT(bill_id, lang) DO UPDATE SET source = excluded.source, plain = excluded.plain,
               sides_json = excluded.sides_json, updated_at = excluded.updated_at`
          )
            .bind(id, lang, source, tPlain || null, JSON.stringify(rest), new Date().toISOString())
            .run();
          await addWrites(env, 1);
        }
      } catch (err) {
        if (err instanceof TranslationLimitError) await addNeurons(env, DAILY_TRANSLATION_NEURONS);
        else console.error('Explainer translation failed:', err);
      }
    }
    if (translated) {
      const t = unflatten(translated, sides);
      Object.assign(body, { lang, plain: t.plain || plain, sides: t.sides, english: { plain, sides } });
    }
  }

  const done = status !== 'limit' && status !== 'error' && !sidesPending && (lang === 'en' || body.lang === lang || !(plain || sides));
  return json(body, 200, done ? { 'Cache-Control': 'public, max-age=3600' } : noStore);
}

// GET /api/bill-translations?lang=pt-BR&ids=119-hr-1,119-s-2
// Saved translated titles and latest actions for a list of bills, so lists
// can show them without translating anything new. Each comes with the
// English it was made from, so the page can skip any that are out of date.
async function getSavedTranslations(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') || '';
  if (!TRANSLATION_LANGUAGES[lang]) return json({ error: 'Unknown language' }, 400);
  const ids = (url.searchParams.get('ids') || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter((s) => /^\d+-[a-z]+-\d+$/.test(s))
    .slice(0, MAX_IDS_PER_LOOKUP);
  if (ids.length === 0) return json({ translations: {} });

  await ensureSchema(env);
  let results: any[] = [];
  try {
    const found = await env.DB.prepare(
      `SELECT bill_id, source_title, title, source_action, latest_action FROM bill_translations
       WHERE lang = ? AND bill_id IN (${ids.map(() => '?').join(',')})`
    )
      .bind(lang, ...ids)
      .all<any>();
    results = found.results || [];
  } catch (err) {
    console.error('Could not read saved translations:', err);
  }
  const translations: Record<string, unknown> = {};
  for (const r of results || []) {
    const tidy = tidyTranslation(lang, { title: r.title, latest_action: r.latest_action });
    translations[r.bill_id] = {
      source_title: r.source_title,
      title: tidy.title ?? r.title,
      source_action: r.source_action,
      latest_action: tidy.latest_action ?? r.latest_action,
    };
  }
  return json({ translations }, 200, { 'Cache-Control': 'public, max-age=60' });
}

// ---------- Members of Congress ----------

// Congress.gov lists names as "Last, First M." Show them as "First M. Last".
function displayName(name: string): string {
  const [last, first] = name.split(',').map((p) => p.trim());
  return first ? `${first} ${last}` : name;
}

function chamberFromTerms(terms: any): string {
  const items: any[] = Array.isArray(terms) ? terms : terms?.item ?? [];
  const latest = items[items.length - 1];
  return latest?.chamber === 'Senate' ? 'Senate' : 'House';
}

// Saves everyone currently serving in Congress (about 540 people, 3 requests).
async function syncMembers(env: Env): Promise<number> {
  await ensureSchema(env);
  const all: any[] = [];
  for (let offset = 0; offset < 1000; offset += 250) {
    const data = await congressGet(env, '/member', {
      currentMember: 'true',
      limit: '250',
      offset: String(offset),
    });
    const page: any[] = data.members ?? [];
    all.push(...page);
    if (page.length < 250) break;
  }
  if (all.length === 0) return 0;

  const today = new Date().toISOString().split('T')[0];
  const stmt = env.DB.prepare(
    `INSERT INTO legislators (id, name, state, party, chamber, image_url, district, is_current, update_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
     ON CONFLICT(id) DO UPDATE SET
       name = excluded.name, state = excluded.state, party = excluded.party, chamber = excluded.chamber,
       image_url = excluded.image_url, district = excluded.district, is_current = 1, update_date = excluded.update_date`
  );
  const statements = all
    .filter((m) => m?.bioguideId && m?.name)
    .map((m) =>
      stmt.bind(
        m.bioguideId,
        displayName(m.name),
        m.state || 'Unknown',
        m.partyName || 'Unknown',
        chamberFromTerms(m.terms),
        m.depiction?.imageUrl || null,
        m.district ?? null,
        today
      )
    );
  // Anyone not in today's list is no longer serving.
  const results = await env.DB.batch([
    env.DB.prepare('UPDATE legislators SET is_current = 0'),
    ...statements,
  ]);
  await addWrites(env, rowsWritten(results));
  await env.DB.prepare(
    'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  )
    .bind('members_synced', new Date().toISOString())
    .run();
  return statements.length;
}

// Members change rarely, so refresh them at most once a day.
// Members are refreshed once a day. In the first two weeks of a new Congress,
// while members are sworn in and Congress.gov updates its list, they're
// refreshed every 6 hours instead (about 2,200 rows written each time).
async function syncMembersIfStale(env: Env): Promise<number> {
  await ensureSchema(env);
  const row = await env.DB.prepare("SELECT value FROM sync_state WHERE key = 'members_synced'").first<{ value: string }>();
  const congress = currentCongress();
  const start = Date.UTC(1789 + (congress - 1) * 2, 0, 3, 17);
  const newCongress = Date.now() - start < 14 * 24 * 60 * 60 * 1000;
  const wait = (newCongress ? 6 : 24) * 60 * 60 * 1000;
  if (row?.value && Date.now() - Date.parse(row.value) < wait) return 0;
  if (await backgroundPaused(env)) return 0; // still due, so the first run after midnight UTC does it
  return syncMembers(env);
}

interface CurrentMember {
  id: string;
  name: string;
  state: string;
  party: string;
  chamber: string;
  image_url: string | null;
  district: number | null;
}

// Everyone now in Congress, by state. The list changes at most a few times a
// day, so it's kept at the edge and filtered here, instead of reading about
// 2,000 rows on every visit.
async function currentMembers(request: Request, env: Env, ctx: ExecutionContext): Promise<CurrentMember[]> {
  const cache = edgeCache();
  const key = new URL('/api/members?list=v1', request.url).toString();
  const cached = await cache?.match(key);
  if (cached) return cached.json();

  await ensureSchema(env);
  const read = async () =>
    (
      await env.DB.prepare(
        `SELECT id, name, state, party, chamber, image_url, district FROM legislators WHERE is_current = 1
         ORDER BY state, chamber DESC, district, name`
      ).all<CurrentMember>()
    ).results;
  let members = await read();
  if (!members.length && env.CONGRESS_API_KEY) {
    await syncMembers(env);
    members = await read();
  }
  if (cache && members.length) {
    ctx.waitUntil(cache.put(key, json(members, 200, { 'Cache-Control': `public, max-age=${LIST_CACHE_SECONDS}` }) as any));
  }
  return members;
}

async function getMembers(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const chamber = url.searchParams.get('chamber') || '';
  const state = url.searchParams.get('state') || '';
  const party = url.searchParams.get('party') || '';
  const search = (url.searchParams.get('search') || '').trim().toLowerCase();

  const all = await currentMembers(request, env, ctx);
  return json(
    {
      members: all.filter(
        (m) =>
          (!chamber || m.chamber === chamber) &&
          (!state || m.state === state) &&
          (!party || m.party === party) &&
          (!search || m.name.toLowerCase().includes(search))
      ),
      states: [...new Set(all.map((m) => m.state))].sort(),
      parties: [...new Set(all.map((m) => m.party))].sort(),
    },
    200,
    { 'Cache-Control': 'public, max-age=300' }
  );
}

// One member, with details and recent sponsored bills fetched live from Congress.gov.
async function getMember(id: string, env: Env, ctx: ExecutionContext, request: Request): Promise<Response> {
  if (!/^[A-Z]\d{6}$/.test(id)) return json({ error: 'Not found' }, 404);

  const cache = edgeCache();
  const cacheKey = new URL(`/api/members/${id}`, request.url).toString();
  const cached = await cache?.match(cacheKey);
  if (cached) return cached;

  await ensureSchema(env);
  const row = await env.DB.prepare('SELECT * FROM legislators WHERE id = ?').bind(id).first<any>();

  let details: any = null;
  let sponsored: any[] = [];
  const mayLookUp = await mayDo(env, request, 'lookup');
  if (env.CONGRESS_API_KEY && mayLookUp) {
    try {
      const [memberData, sponsoredData] = await Promise.all([
        congressGet(env, `/member/${id}`),
        congressGet(env, `/member/${id}/sponsored-legislation`, { limit: '10' }).catch(() => null),
      ]);
      details = memberData?.member ?? null;
      sponsored = (sponsoredData?.sponsoredLegislation ?? [])
        .filter((b: any) => b?.type && b?.number && b?.congress)
        .map((b: any) => {
          const type = String(b.type).toLowerCase();
          return {
            id: `${b.congress}-${type}-${b.number}`,
            bill_number: `${String(b.type).toUpperCase()} ${b.number}`,
            congress: b.congress,
            title: b.title || '',
            introduced_date: b.introducedDate || null,
            latest_action: b.latestAction?.text || null,
            status: statusFromAction(b.latestAction?.text),
          };
        });
    } catch (err) {
      console.error(err);
    }
  }

  if (!row && !details) return mayLookUp ? json({ error: 'Not found' }, 404) : tooMany();

  const terms: any[] = Array.isArray(details?.terms) ? details.terms : details?.terms?.item ?? [];
  const firstYear = terms.length ? Math.min(...terms.map((t: any) => t.startYear || 9999)) : null;
  const member = {
    id,
    name: details?.directOrderName ?? row?.name ?? '',
    state: details?.state ?? row?.state ?? '',
    party: details?.partyHistory?.[details.partyHistory.length - 1]?.partyName ?? row?.party ?? '',
    chamber: details ? chamberFromTerms(details.terms) : row?.chamber ?? '',
    district: details?.district ?? row?.district ?? null,
    image_url: details?.depiction?.imageUrl ?? row?.image_url ?? null,
    serving_since: firstYear && firstYear !== 9999 ? firstYear : null,
    website: typeof details?.officialWebsiteUrl === 'string' && details.officialWebsiteUrl.startsWith('https://')
      ? details.officialWebsiteUrl
      : null,
    phone: details?.addressInformation?.phoneNumber ?? null,
    office: details?.addressInformation?.officeAddress ?? null,
    sponsored_count: details?.sponsoredLegislation?.count ?? null,
    cosponsored_count: details?.cosponsoredLegislation?.count ?? null,
    is_current: row ? Boolean(row.is_current) : Boolean(details?.currentMember),
    recent_bills: sponsored,
  };

  const response = json({ member }, 200, { 'Cache-Control': `public, max-age=${details ? 3600 : 60}` });
  if (details && cache) ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}


// ---------- Signed-in users (Firebase) ----------

// Firebase signs each user's ID token with Google's keys. We check the
// signature and the token's details here, so only the real account holder
// can read or change their tracked items.
const GOOGLE_KEYS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let googleKeys: { keys: any[]; expires: number } | null = null;

async function getGoogleKeys(): Promise<any[]> {
  if (googleKeys && googleKeys.expires > Date.now()) return googleKeys.keys;
  const res = await fetch(GOOGLE_KEYS_URL);
  if (!res.ok) throw new Error('Could not load sign-in keys');
  const data: any = await res.json();
  const maxAge = Number(/max-age=(\d+)/.exec(res.headers.get('Cache-Control') || '')?.[1] || 3600);
  googleKeys = { keys: data.keys ?? [], expires: Date.now() + maxAge * 1000 };
  return googleKeys.keys;
}

function base64UrlToBytes(input: string): Uint8Array {
  const b64 = input.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(input.length / 4) * 4, '=');
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getUser(
  request: Request,
  env: Env
): Promise<{ uid: string; email?: string; emailVerified?: boolean } | null> {
  const header = request.headers.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const head = JSON.parse(new TextDecoder().decode(base64UrlToBytes(parts[0])));
    const claims = JSON.parse(new TextDecoder().decode(base64UrlToBytes(parts[1])));
    if (head.alg !== 'RS256' || !head.kid) return null;

    const projectId = env.FIREBASE_PROJECT_ID || 'policy-explained';
    const now = Math.floor(Date.now() / 1000);
    if (claims.aud !== projectId) return null;
    if (claims.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (typeof claims.exp !== 'number' || claims.exp < now) return null;
    if (typeof claims.iat !== 'number' || claims.iat > now + 300) return null;
    if (typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 128) return null;

    const jwk = (await getGoogleKeys()).find((k) => k.kid === head.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      key,
      base64UrlToBytes(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
    );
    return valid ? { uid: claims.sub, email: claims.email, emailVerified: claims.email_verified === true } : null;
  } catch (err) {
    console.error('Token check failed:', err);
    return null;
  }
}

const ITEM_ID_PATTERNS: Record<string, RegExp> = {
  bill: /^\d+-[a-z]+-\d+$/,
  member: /^[A-Z]\d{6}$/,
};

async function getTracked(uid: string, env: Env): Promise<Response> {
  await ensureSchema(env);
  const bills = await env.DB.prepare(
    `SELECT t.item_id AS id, t.created_at AS tracked_at, b.bill_number, b.congress, b.title, b.chamber, b.status,
            b.introduced_date, b.update_date, b.latest_action, b.latest_action_date
     FROM tracked_items t LEFT JOIN bills b ON b.id = t.item_id
     WHERE t.user_id = ? AND t.item_type = 'bill' ORDER BY t.created_at DESC`
  )
    .bind(uid)
    .all();
  const members = await env.DB.prepare(
    `SELECT t.item_id AS id, t.created_at AS tracked_at, l.name, l.state, l.party, l.chamber, l.image_url, l.district
     FROM tracked_items t LEFT JOIN legislators l ON l.id = t.item_id
     WHERE t.user_id = ? AND t.item_type = 'member' ORDER BY t.created_at DESC`
  )
    .bind(uid)
    .all();
  return json({ bills: bills.results, members: members.results }, 200, { 'Cache-Control': 'private, no-store' });
}

async function addTracked(uid: string, request: Request, env: Env): Promise<Response> {
  const body: any = await request.json().catch(() => ({}));
  const type = String(body?.type || '');
  const id = String(body?.id || '');
  if (!ITEM_ID_PATTERNS[type] || !ITEM_ID_PATTERNS[type].test(id)) return json({ error: 'Invalid item' }, 400);

  await ensureSchema(env);
  const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM tracked_items WHERE user_id = ?').bind(uid).first<{ n: number }>();
  if ((count?.n ?? 0) >= 500) return json({ error: 'You can track up to 500 items.' }, 400);

  await env.DB.prepare(
    'INSERT INTO tracked_items (user_id, item_type, item_id, created_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING'
  )
    .bind(uid, type, id, new Date().toISOString())
    .run();
  return json({ success: true }, 200, { 'Cache-Control': 'private, no-store' });
}

async function removeTracked(uid: string, type: string, id: string, env: Env): Promise<Response> {
  await ensureSchema(env);
  await env.DB.prepare('DELETE FROM tracked_items WHERE user_id = ? AND item_type = ? AND item_id = ?')
    .bind(uid, type, id)
    .run();
  return json({ success: true }, 200, { 'Cache-Control': 'private, no-store' });
}

// ---------- Report a mistake ----------

// Readers can report a mistake on any page. Reports are kept in D1 until the
// site owner marks them handled on /usage, and no email is sent. To stop spam
// for free: a hidden field only bots fill in, a minimum time on the form, at
// most 5 reports a day from one connection and 100 a day in all. The
// connection is only kept as a scrambled code made with a random key that is
// replaced every day, so it can't be turned back into an address.
// The table is made the first time a report comes in, outside setUpSchema, so
// adding it doesn't re-run the full schema setup.
const REPORTS_PER_SENDER_PER_DAY = 5;
const REPORTS_PER_DAY = 100;
let reportsTableReady = false;

async function ensureReportsTable(env: Env) {
  if (reportsTableReady) return;
  if ((await getState(env, 'reports_table')) !== '1') {
    const results = await env.DB.batch([
      env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS error_reports (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          created_at TEXT NOT NULL,
          page TEXT NOT NULL,
          bill_id TEXT,
          message TEXT NOT NULL,
          email TEXT,
          lang TEXT,
          sender TEXT NOT NULL
        )`
      ),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_reports_sender ON error_reports(sender)'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_reports_created ON error_reports(created_at)'),
      env.DB.prepare(
        "INSERT INTO sync_state (key, value) VALUES ('reports_table', '1') ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      ),
    ]);
    await addWrites(env, rowsWritten(results));
  }
  reportsTableReady = true;
}

function hex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
}

// A scrambled code for the connection, made with today's random key.
async function senderCode(request: Request, env: Env, day: string): Promise<string> {
  const keyName = `report_key:${day}`;
  let secret = await getState(env, keyName);
  if (!secret) {
    secret = hex(crypto.getRandomValues(new Uint8Array(32)).buffer);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM sync_state WHERE key LIKE 'report_key:%' AND key < ?").bind(keyName),
      env.DB.prepare('INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO NOTHING').bind(keyName, secret),
    ]);
    secret = (await getState(env, keyName)) || secret;
  }
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${secret}|${ip}`)));
}

const BILL_ID_PATTERN = /^\d+-[a-z]+-\d+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/reports
async function createReport(request: Request, env: Env): Promise<Response> {
  const noStore = { 'Cache-Control': 'private, no-store' };
  const body: any = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ error: 'bad_request' }, 400, noStore);

  // Bots fill in the hidden field or send the form instantly. Tell them it
  // worked so they don't try again, and keep nothing.
  if (String(body.website || '').trim() || Number(body.elapsed_ms) < 3000) {
    return json({ success: true }, 200, noStore);
  }

  const message = String(body.message || '').trim();
  const email = String(body.email || '').trim();
  const page = String(body.page || '').slice(0, 200);
  const billId = String(body.bill_id || '').toLowerCase();
  const lang = String(body.lang || '').slice(0, 10);
  if (message.length < 5 || message.length > 2000) return json({ error: 'bad_message' }, 400, noStore);
  if (email && (email.length > 200 || !EMAIL_PATTERN.test(email))) return json({ error: 'bad_email' }, 400, noStore);
  if (!page.startsWith('/')) return json({ error: 'bad_request' }, 400, noStore);
  // Many links in one report is almost always spam.
  if ((message.match(/https?:\/\//gi) || []).length > 3) return json({ success: true }, 200, noStore);

  await ensureSchema(env);
  await ensureReportsTable(env);
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const sender = await senderCode(request, env, day);
  const counts = await env.DB.prepare(
    `SELECT (SELECT COUNT(*) FROM error_reports WHERE sender = ?) AS mine,
            (SELECT COUNT(*) FROM error_reports WHERE created_at >= ?) AS today`
  )
    .bind(sender, `${day}T00:00:00.000Z`)
    .first<{ mine: number; today: number }>();
  if ((counts?.mine ?? 0) >= REPORTS_PER_SENDER_PER_DAY || (counts?.today ?? 0) >= REPORTS_PER_DAY) {
    return json({ error: 'too_many' }, 429, noStore);
  }

  const result = await env.DB.prepare(
    `INSERT INTO error_reports (created_at, page, bill_id, message, email, lang, sender)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(now.toISOString(), page, BILL_ID_PATTERN.test(billId) ? billId : null, message, email || null, lang || null, sender)
    .run();
  await addWrites(env, rowsWritten([result]));
  return json({ success: true }, 200, noStore);
}

// GET /api/admin/reports and DELETE /api/admin/reports/:id, for the site owner only.
async function ownerReports(request: Request, env: Env, deleteId: number | null): Promise<Response> {
  const noStore = { 'Cache-Control': 'private, no-store' };
  const user = await getUser(request, env);
  if (!user) return json({ error: 'Please sign in.' }, 401, noStore);
  if (!isOwner(user, env)) return json({ error: 'not_owner' }, 403, noStore);
  await ensureSchema(env);
  await ensureReportsTable(env);
  if (deleteId !== null) {
    await env.DB.prepare('DELETE FROM error_reports WHERE id = ?').bind(deleteId).run();
    return json({ success: true }, 200, noStore);
  }
  const { results } = await env.DB.prepare(
    `SELECT id, created_at, page, bill_id, message, email, lang FROM error_reports ORDER BY id DESC LIMIT 100`
  ).all();
  return json({ reports: results || [] }, 200, noStore);
}

// ---------- Find your representatives ----------

const CENSUS_GEOCODER = 'https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress';
// "Current_Current" has the newest district maps. Between an election and the day the
// new Congress starts (Jan 3), those are the maps for the next Congress, so we fall back
// to the previous year's vintage to get the districts for the members serving now.
const CENSUS_VINTAGES = ['Current_Current', 'ACS2025_Current', 'ACS2024_Current'];

interface District {
  state: string; // full name, like "California", to match the legislators table
  district: number | null; // null means one at-large seat (or a delegate)
  congress: number | null; // which Congress these district lines are for
  matched_address: string;
}

// Reads the state and congressional district out of one Census geocoder response.
function parseCensusDistrict(data: any): District | null {
  const match = data?.result?.addressMatches?.[0];
  const geos = match?.geographies;
  if (!geos) return null;
  const stateName = geos['States']?.[0]?.NAME;
  const cdKey = Object.keys(geos).find((k) => /Congressional Districts/i.test(k));
  const cd = cdKey ? geos[cdKey]?.[0] : null;
  if (!stateName || !cd) return null;

  // Newer maps have a field like CD120; older ones only have GEOID (state code + district).
  const codeKey = Object.keys(cd).find((k) => /^CD\d+$/.test(k));
  const geoid = String(cd.GEOID || '');
  const code = codeKey ? String(cd[codeKey]) : /^\d{4}$/.test(geoid) ? geoid.slice(2) : String(cd.BASENAME || '');
  let district: number | null;
  if (/^\d+$/.test(code)) {
    const n = Number(code);
    // 00 is an at-large seat, 98 a non-voting delegate (DC and the territories).
    district = n === 0 || n === 98 ? null : n;
  } else if (/at large/i.test(String(cd.BASENAME || cd.NAME || ''))) {
    district = null;
  } else {
    return null;
  }
  const sessionText = String(cd.CDSESSN || cdKey?.match(/(\d+)(st|nd|rd|th)/)?.[1] || '');
  const congress = /^\d+$/.test(sessionText) ? Number(sessionText) : null;
  return { state: stateName, district, congress, matched_address: String(match.matchedAddress || '') };
}

async function geocodeDistrict(address: string): Promise<District | null> {
  const wanted = currentCongress();
  let first: District | null = null;
  for (const vintage of CENSUS_VINTAGES) {
    const params = new URLSearchParams({
      address,
      benchmark: 'Public_AR_Current',
      vintage,
      layers: 'all',
      format: 'json',
    });
    const response = await fetch(`${CENSUS_GEOCODER}?${params.toString()}`, {
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`Census geocoder returned ${response.status}`);
    const found = parseCensusDistrict(await response.json());
    if (!found) return first; // address not found; later vintages won't find it either
    if (found.congress === null || found.congress === wanted) return found;
    first = first ?? found;
  }
  return first;
}

// The House member and two senators for a state and district.
async function membersForDistrict(request: Request, env: Env, ctx: ExecutionContext, state: string, district: number | null) {
  return (await currentMembers(request, env, ctx))
    .filter((m) => m.state === state && (m.chamber === 'Senate' || (district === null ? !m.district : m.district === district)))
    .sort((a, b) => a.chamber.localeCompare(b.chamber) || a.name.localeCompare(b.name));
}

async function findRepresentatives(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const noStore = { 'Cache-Control': 'private, no-store' };
  const address = (new URL(request.url).searchParams.get('address') || '').trim();
  if (address.length < 5 || address.length > 200) {
    return json({ error: 'Please enter a full street address, city, and state.' }, 400, noStore);
  }
  if (/^\d{5}(-\d{4})?$/.test(address)) {
    return json(
      {
        error:
          'A ZIP code alone isn\'t enough, because many ZIP codes cross district lines. Please enter your street address, city and state.',
      },
      400,
      noStore
    );
  }
  const busy = "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.";
  if (!(await mayDo(env, request, 'address'))) return tooMany(busy);
  await ensureSchema(env);
  // The address goes to the Census Bureau and nowhere else. It is never logged or saved.
  let found: District | null;
  try {
    found = await geocodeDistrict(address);
  } catch {
    return json({ error: busy }, 502, noStore);
  }
  if (!found) {
    return json(
      { error: "We couldn't find that address. Try the full street address with city and state." },
      404,
      noStore
    );
  }
  const members = await membersForDistrict(request, env, ctx, found.state, found.district);
  return json({ ...found, members }, 200, noStore);
}

async function getMyDistrict(uid: string, request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  await ensureSchema(env);
  const row = await env.DB.prepare('SELECT state, district FROM user_districts WHERE user_id = ?')
    .bind(uid)
    .first<{ state: string; district: number | null }>();
  if (!row) return json({ saved: false, members: [] }, 200, { 'Cache-Control': 'private, no-store' });
  const members = await membersForDistrict(request, env, ctx, row.state, row.district);
  return json({ saved: true, state: row.state, district: row.district, members }, 200, {
    'Cache-Control': 'private, no-store',
  });
}

async function saveMyDistrict(uid: string, request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const body: any = await request.json().catch(() => ({}));
  const state = String(body?.state || '');
  const district = body?.district === null || body?.district === undefined ? null : Number(body.district);
  if (district !== null && !(Number.isInteger(district) && district > 0 && district < 100)) {
    return json({ error: 'Invalid district' }, 400);
  }
  await ensureSchema(env);
  const known = await env.DB.prepare('SELECT 1 AS ok FROM legislators WHERE state = ? LIMIT 1').bind(state).first();
  if (!known) return json({ error: 'Invalid state' }, 400);
  await env.DB.prepare(
    `INSERT INTO user_districts (user_id, state, district, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, district = excluded.district, updated_at = excluded.updated_at`
  )
    .bind(uid, state, district, new Date().toISOString())
    .run();
  return getMyDistrict(uid, request, env, ctx);
}

async function removeMyDistrict(uid: string, env: Env): Promise<Response> {
  await ensureSchema(env);
  await env.DB.prepare('DELETE FROM user_districts WHERE user_id = ?').bind(uid).run();
  return json({ success: true }, 200, { 'Cache-Control': 'private, no-store' });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const { pathname } = new URL(request.url);

    try {
      if ((request.method === 'GET' || request.method === 'HEAD') && pathname === '/sitemap.xml') {
        return await getSitemap(request, env, ctx);
      }
      if (pathname.startsWith('/api/')) {
        if (!(await withinLimit(env.API_LIMITER, request, 'api'))) return tooMany();
        const saves = request.method !== 'GET' && pathname.startsWith('/api/me/');
        if (saves && !(await mayDo(env, request, 'save'))) return tooMany();
      }
      if (request.method === 'GET' && pathname === '/api/bills') {
        return await getBills(request, env, ctx);
      }
      if (request.method === 'GET' && pathname === '/api/bill-filters') {
        return await getFilters(request, env, ctx);
      }
      if (request.method === 'GET' && pathname === '/api/bill-translations') {
        return await getSavedTranslations(request, env);
      }
      // /api/bills/:id, /api/bills/:id/translation and /api/bills/:id/explainer
      const billMatch = /^\/api\/bills\/([^/]+)(\/translation|\/explainer)?$/.exec(pathname);
      if (request.method === 'GET' && billMatch) {
        const id = cleanBillId(decodeURIComponent(billMatch[1]));
        if (!id) return json({ error: 'Not found' }, 404);
        if (billMatch[2] === '/translation') return await getBillTranslation(id, request, env, ctx);
        if (billMatch[2] === '/explainer') return await getBillExplainer(id, request, env, ctx);
        return await getBill(id, env, ctx, request);
      }
      if (request.method === 'GET' && pathname === '/api/members') {
        return await getMembers(request, env, ctx);
      }
      const memberMatch = /^\/api\/members\/([^/]+)$/.exec(pathname);
      if (request.method === 'GET' && memberMatch) {
        return await getMember(decodeURIComponent(memberMatch[1]).toUpperCase(), env, ctx, request);
      }
      if (request.method === 'GET' && pathname === '/api/admin/usage') {
        return await getTranslationUsage(request, env);
      }
      if (request.method === 'GET' && pathname === '/api/news') {
        // Besides the 5-minute job, a visit also checks one feed that's more
        // than 70 minutes old, at most once every 5 minutes per instance.
        if (Date.now() - lastNewsNudge > 60 * 1000) {
          lastNewsNudge = Date.now();
          ctx.waitUntil(
            refreshNews(env, 70 * 60 * 1000)
              .catch((err) => console.error('News refresh failed:', err))
          );
        }
        return await getNews(request, env);
      }
      if (request.method === 'GET' && pathname === '/api/assistant/status') {
        return getAssistantStatus(env);
      }
      if (request.method === 'POST' && pathname === '/api/assistant') {
        return await askAssistant(request, env);
      }
      if (request.method === 'POST' && pathname === '/api/reports') {
        return await createReport(request, env);
      }
      if (request.method === 'GET' && pathname === '/api/admin/reports') {
        return await ownerReports(request, env, null);
      }
      const reportMatch = /^\/api\/admin\/reports\/(\d+)$/.exec(pathname);
      if (request.method === 'DELETE' && reportMatch) {
        return await ownerReports(request, env, Number(reportMatch[1]));
      }
      if (request.method === 'GET' && pathname === '/api/representatives') {
        return await findRepresentatives(request, env, ctx);
      }
      if (pathname === '/api/me/district') {
        const user = await getUser(request, env);
        if (!user) return json({ error: 'Please sign in.' }, 401);
        if (request.method === 'GET') return await getMyDistrict(user.uid, request, env, ctx);
        if (request.method === 'PUT') return await saveMyDistrict(user.uid, request, env, ctx);
        if (request.method === 'DELETE') return await removeMyDistrict(user.uid, env);
        return json({ error: 'Not found' }, 404);
      }
      if (pathname === '/api/me/tracked' || pathname.startsWith('/api/me/tracked/')) {
        const user = await getUser(request, env);
        if (!user) return json({ error: 'Please sign in.' }, 401);
        if (request.method === 'GET' && pathname === '/api/me/tracked') return await getTracked(user.uid, env);
        if (request.method === 'POST' && pathname === '/api/me/tracked') return await addTracked(user.uid, request, env);
        const removeMatch = /^\/api\/me\/tracked\/(bill|member)\/([^/]+)$/.exec(pathname);
        if (request.method === 'DELETE' && removeMatch) {
          return await removeTracked(user.uid, removeMatch[1], decodeURIComponent(removeMatch[2]), env);
        }
        return json({ error: 'Not found' }, 404);
      }
      if (pathname === '/api/sync' && request.method === 'POST') {
        // Locked so strangers can't use up your Congress.gov request limit.
        // The hourly schedule below keeps bills fresh without this.
        const auth = request.headers.get('Authorization');
        if (!env.SYNC_TOKEN || auth !== `Bearer ${env.SYNC_TOKEN}`) {
          return json({ error: 'Not allowed' }, 403);
        }
        const counts = await syncAll(env);
        const members = await syncMembers(env);
        return json({ success: true, ...counts, members });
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

  // Runs on the cron schedule in wrangler.json: refreshes the newest bills,
  // adds 250 older ones from the kept Congresses, and refreshes members daily.
  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    // Every 5 minutes: look up policy areas, sponsors and committees. Every hour: everything else.
    if (controller.cron === '*/5 * * * *') {
      // One after another, so the three jobs never run more than 45 outside
      // requests at once.
      ctx.waitUntil(
        (async () => {
          try {
            await ensureSchema(env);
            await ensureFilterIndexes(env);
          } catch (err) {
            console.error('Filter index build failed:', err);
          }
          try {
            await ensurePolicyTodoIndex(env);
          } catch (err) {
            console.error('Policy index build failed:', err);
          }
          try {
            console.log(`Saved policy areas for ${await syncPolicyAreas(env)} bills`);
          } catch (err) {
            console.error('Policy area sync failed:', err);
          }
          try {
            console.log(`Saved sponsors (${await syncSponsors(env)} rows)`);
          } catch (err) {
            console.error('Sponsor sync failed:', err);
          }
          try {
            console.log(`Saved committee referrals (${await syncCommitteeBills(env)} rows)`);
          } catch (err) {
            console.error('Committee sync failed:', err);
          }
          try {
            // One news feed per run (one outside request), oldest first.
            await refreshNews(env, 55 * 60 * 1000);
          } catch (err) {
            console.error('News refresh failed:', err);
          }
        })()
      );
      return;
    }
    ctx.waitUntil(
      syncAll(env).then((n) => console.log(`Synced ${n.latest} recent and ${n.older} older bills`))
    );
    ctx.waitUntil(
      syncMembersIfStale(env).then((n) => n && console.log(`Synced ${n} members of Congress`))
    );
    ctx.waitUntil(
      backgroundPaused(env)
        .then(async (paused) => paused || (await addWrites(env, await pruneNews(env))))
        .catch((err) => console.error('News cleanup failed:', err))
    );
  },
};
