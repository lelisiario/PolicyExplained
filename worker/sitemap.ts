// ---------- Sitemap for search engines ----------
//
// /sitemap.xml lists the pages worth finding in a search: the site's own
// pages, the Issues guides, current members of Congress, and the bills with
// the most to read. public/robots.txt points search engines to it.
//
// Bill and member addresses come from the database, so that list is worked
// out at most once a day and saved as one row in sync_state. Every other
// request reads that row (or the copy Cloudflare keeps for an hour), however
// often crawlers ask, so they can't use up the free plan's daily reads.

import type { D1Database, ExecutionContext, Fetcher } from '@cloudflare/workers-types';
import { ensureExplainerSchema } from './explainers';

export interface SitemapEnv {
  DB: D1Database;
  ASSETS: Fetcher;
}

// Always the public address, so test versions of the site never list themselves.
const SITE = 'https://policyexplained.org';

// Public pages from src/App.tsx. Add new pages here. Left out on purpose:
// /login and /dashboard (sign-in), /usage (owner only), /search (results),
// /legislation-list (same page as /legislation) and /interactive-map (not
// built yet). The Issues pages add themselves, see issuePages below.
export const PAGES = [
  '/',
  '/legislation',
  '/elected-officials',
  '/house-of-representatives',
  '/senators',
  '/president',
  '/vice-president',
  '/scotus',
  '/news',
  '/educational-resources',
  '/about',
  '/report',
  '/privacy',
];

// The format allows 50,000 addresses a file. This keeps the saved list small.
const MAX_BILLS = 10_000;
const LIST_KEY = 'sitemap_list';
const TRIED_KEY = 'sitemap_tried';
const HOUR = 60 * 60 * 1000;
const REBUILD_AFTER = 24 * HOUR;
const RETRY_AFTER = HOUR;

interface Entry {
  path: string;
  date?: string | null;
}

interface SavedList {
  at: string;
  bills: [string, string][]; // id, date of its last change ('' if unknown)
  members: string[];
}

const BILL_ID = /^\d+-[a-z]+-\d+$/;
const MEMBER_ID = /^[A-Z]\d{6}$/;
const ISSUE_ID = /^[a-z0-9-]{1,60}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function sitemapXml(entries: Entry[]): string {
  const urls = entries.map(
    ({ path, date }) =>
      `<url><loc>${SITE}${path}</loc>${date && DATE.test(date) ? `<lastmod>${date}</lastmod>` : ''}</url>`
  );
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls.join('\n')}\n</urlset>\n`
  );
}

// The Issues pages, read from the same file those pages use, so a new guide is
// listed as soon as it's live. While the site has no such file, the app's own
// page comes back instead of JSON, and nothing is listed.
async function issuePages(env: SitemapEnv): Promise<Entry[]> {
  try {
    const res = await env.ASSETS.fetch(`${SITE}/data/issues.json`);
    if (!res.ok || !(res.headers.get('Content-Type') || '').includes('json')) return [];
    const { issues } = (await res.json()) as { issues?: { id?: unknown; checked?: unknown }[] };
    const guides = (Array.isArray(issues) ? issues : [])
      .filter((i) => ISSUE_ID.test(String(i?.id)))
      .map((i) => ({ path: `/issues/${i.id}`, date: String(i.checked || '') }));
    return guides.length ? [{ path: '/issues' }, ...guides] : [];
  } catch (err) {
    console.error('Could not list the Issues pages:', err);
    return [];
  }
}

// The bills to list: those now shown as passed by a chamber, sent to the
// President, vetoed or signed into law, and those that already have a
// plain-words version. The rest have little to read yet, and search engines
// still reach them through links.
async function buildList(env: SitemapEnv): Promise<SavedList> {
  await ensureExplainerSchema(env.DB);
  const [moved, explained, members] = await env.DB.batch<any>([
    env.DB.prepare(
      `SELECT id, COALESCE(latest_action_date, introduced_date) AS date FROM bills
        WHERE status IN ('Passed House', 'Passed Senate', 'Sent to President', 'Vetoed', 'Became Law')`
    ),
    // CROSS JOIN makes SQLite start from the short table of opened bills.
    env.DB.prepare(
      `SELECT b.id, MAX(COALESCE(b.latest_action_date, b.introduced_date, ''), substr(COALESCE(e.plain_at, ''), 1, 10)) AS date
         FROM bill_explainers e CROSS JOIN bills b ON b.id = e.bill_id
        WHERE e.plain_text IS NOT NULL`
    ),
    env.DB.prepare('SELECT id FROM legislators WHERE is_current = 1 ORDER BY id'),
  ]);
  const bills = new Map<string, string>();
  for (const row of [...moved.results, ...explained.results]) {
    if (BILL_ID.test(row.id)) bills.set(row.id, String(row.date || '').slice(0, 10));
  }
  return {
    at: new Date().toISOString(),
    bills: [...bills].sort((a, b) => (a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0)).slice(0, MAX_BILLS),
    members: members.results.map((m) => String(m.id)).filter((id) => MEMBER_ID.test(id)),
  };
}

const SAVE = 'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value';

// The saved list, made again when it's a day old. Only the request that claims
// the turn does the work, and a failed try waits an hour, so a burst of
// requests can't repeat it. The others get the list as it was.
async function savedList(env: SitemapEnv): Promise<SavedList | null> {
  const row = await env.DB.prepare('SELECT value FROM sync_state WHERE key = ?').bind(LIST_KEY).first<{ value: string }>();
  let list: SavedList | null = null;
  try {
    list = row ? JSON.parse(row.value) : null;
  } catch {
    /* Unreadable, so it's made again. */
  }
  const now = Date.now();
  if (list && now - Date.parse(list.at) < REBUILD_AFTER) return list;

  const claim = await env.DB.prepare(`${SAVE} WHERE sync_state.value < ?`)
    .bind(TRIED_KEY, new Date(now).toISOString(), new Date(now - RETRY_AFTER).toISOString())
    .run();
  if (!claim.meta?.changes) return list;
  try {
    const fresh = await buildList(env);
    await env.DB.prepare(SAVE).bind(LIST_KEY, JSON.stringify(fresh)).run();
    return fresh;
  } catch (err) {
    console.error('Could not make the sitemap list:', err);
    return list;
  }
}

// GET /sitemap.xml
export async function getSitemap(request: Request, env: SitemapEnv, ctx: ExecutionContext): Promise<Response> {
  // One saved copy whatever comes after "?", so adding to the address can't skip it.
  const cache = (globalThis as any).caches?.default as Cache | undefined;
  const key = new URL('/sitemap.xml', request.url).toString();
  const cached = await cache?.match(key);
  if (cached) return cached;

  const list = await savedList(env).catch((err) => {
    console.error('Could not read the sitemap list:', err);
    return null;
  });
  const xml = sitemapXml([
    ...PAGES.map((path) => ({ path })),
    ...(await issuePages(env)),
    ...(list?.members ?? []).map((id) => ({ path: `/members/${id}` })),
    ...(list?.bills ?? []).map(([id, date]) => ({ path: `/legislation/${id}`, date })),
  ]);
  const response = new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      // Without the list (first minutes, or a database problem) it isn't kept.
      'Cache-Control': list ? 'public, max-age=3600' : 'no-store',
    },
  });
  if (list && cache) ctx.waitUntil(cache.put(key, response.clone()));
  return response;
}

// ---------- Search engines and the free AI allowance ----------

// Whether a request comes from a program reading the site for a search engine
// or a link preview. They get what's already saved, but nothing new is written
// or translated for them, so the day's free AI allowance stays for readers.
export function isCrawler(request: Request): boolean {
  // "Cubot" is a make of phone, not a crawler.
  return /(?<!cu)bot\b|crawl|spider|slurp|google-inspectiontool|bingpreview|facebookexternalhit/i.test(
    request.headers.get('User-Agent') || ''
  );
}
