// ---------- News from official sources ----------
//
// Headlines from six official, public-domain sources (work by the federal
// government isn't copyrighted). Only the headline, date, source and link are
// saved; readers click through to the official page. One feed is checked per
// 5-minute run, so each feed is checked about once an hour, and each check
// makes one outside request. Only new headlines are written (about 4 rows
// each); headlines already saved cost one row read each.

export interface NewsEnv {
  DB: D1Database;
  CONGRESS_API_KEY?: string;
}

export type NewsSource = 'congress' | 'govinfo' | 'fedreg' | 'cbo' | 'gao' | 'crs';
export const NEWS_SOURCES: NewsSource[] = ['congress', 'govinfo', 'fedreg', 'cbo', 'gao', 'crs'];

interface Feed {
  key: string;
  source: NewsSource;
  kind: 'rss' | 'federalRegister' | 'crs';
  url: (congress: number) => string;
  // For feeds whose headlines name bills of a known Congress: that Congress.
  // Other feeds link a headline to a bill only through a Congress.gov bill link.
  billCongress?: (congress: number) => number;
}

const FR = 'https://www.federalregister.gov/api/v1/documents.json?order=newest&per_page=20' +
  '&fields[]=title&fields[]=html_url&fields[]=publication_date';

const FEEDS: Feed[] = [
  {
    key: 'house-floor',
    source: 'congress',
    kind: 'rss',
    url: () => 'https://www.congress.gov/rss/house-floor-today.xml',
    billCongress: (c) => c,
  },
  {
    key: 'senate-floor',
    source: 'congress',
    kind: 'rss',
    url: () => 'https://www.congress.gov/rss/senate-floor-today.xml',
    billCongress: (c) => c,
  },
  { key: 'presented', source: 'congress', kind: 'rss', url: () => 'https://www.congress.gov/rss/presented-to-president.xml' },
  { key: 'most-viewed', source: 'congress', kind: 'rss', url: () => 'https://www.congress.gov/rss/most-viewed-bills.xml' },
  { key: 'laws', source: 'govinfo', kind: 'rss', url: () => 'https://www.govinfo.gov/rss/plaw.xml' },
  { key: 'record', source: 'govinfo', kind: 'rss', url: () => 'https://www.govinfo.gov/rss/crec.xml' },
  { key: 'hearings', source: 'govinfo', kind: 'rss', url: () => 'https://www.govinfo.gov/rss/chrg.xml' },
  { key: 'presidential', source: 'govinfo', kind: 'rss', url: () => 'https://www.govinfo.gov/rss/dcpd.xml' },
  { key: 'executive-orders', source: 'fedreg', kind: 'federalRegister', url: () => `${FR}&conditions[type][]=PRESDOCU` },
  // Only rules the government marks as significant; all rules would be hundreds a day.
  { key: 'rules', source: 'fedreg', kind: 'federalRegister', url: () => `${FR}&conditions[type][]=RULE&conditions[significant]=1` },
  {
    key: 'cbo',
    source: 'cbo',
    kind: 'rss',
    url: (c) => `https://www.cbo.gov/rss/${c}congress-cost-estimates.xml`,
    billCongress: (c) => c,
  },
  { key: 'gao', source: 'gao', kind: 'rss', url: () => 'https://www.gao.gov/rss/reports.xml' },
  { key: 'crs', source: 'crs', kind: 'crs', url: () => '/crsreport' },
];

const ITEMS_PER_CHECK = 25;
const KEEP_DAYS = 120;
const STATE_PREFIX = 'news_checked_';

interface NewsItem {
  title: string;
  url: string;
  published: string; // ISO date and time
}

// The news tables are set up on their own (not in setUpSchema), so adding
// them doesn't make every Worker instance redo the full bill setup.
let newsSchemaReady = false;

export async function ensureNewsSchema(env: NewsEnv) {
  if (newsSchemaReady) return;
  const done = await env.DB.prepare("SELECT value FROM sync_state WHERE key = 'news_schema'").first<{ value: string }>();
  if (done?.value !== '1') {
    await setUpNewsSchema(env);
    await env.DB.prepare(
      "INSERT INTO sync_state (key, value) VALUES ('news_schema', '1') ON CONFLICT(key) DO UPDATE SET value = excluded.value"
    ).run();
  }
  newsSchemaReady = true;
}

async function setUpNewsSchema(env: NewsEnv) {
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS news_items (
        id TEXT PRIMARY KEY,
        source TEXT NOT NULL,
        feed TEXT NOT NULL,
        title TEXT NOT NULL,
        url TEXT NOT NULL,
        published TEXT NOT NULL,
        added TEXT NOT NULL
      )`
    ),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_news_published ON news_items(published)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_news_source ON news_items(source, published)'),
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS news_bills (
        bill_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        PRIMARY KEY (bill_id, item_id)
      ) WITHOUT ROWID`
    ),
  ]);
}

// ---------- Reading feeds ----------

function decode(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(block: string, name: string): string {
  const m = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i').exec(block);
  return m ? m[1] : '';
}

function toIso(value: string): string | null {
  const t = Date.parse(value.trim());
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

function safeUrl(value: string): string | null {
  try {
    const u = new URL(value.trim());
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString().replace(/^http:/, 'https:') : null;
  } catch {
    return null;
  }
}

// RSS 2.0 <item> or Atom <entry>. CBO's feed is plain XML with <item key="0">
// blocks and a <Date> tag, which the same code reads.
// Congress.gov's items have only a bill number as the title ("H.R.6332"),
// with the bill's name in the description, and no date of their own: the
// feed's date applies to every item.
// Items with no date of their own get the feed's date, which is only right
// for the newest ones, so fewer of them are kept: 10 per check, and 3 on a
// feed's very first check.
export function parseFeed(xml: string, now = new Date(), firstCheck = false): NewsItem[] {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  const header = xml.slice(0, Math.max(0, xml.search(/<item[\s>]|<entry[\s>]/i)));
  const feedDate =
    toIso(decode(tag(header, 'pubDate') || tag(header, 'lastBuildDate') || tag(header, 'updated'))) || now.toISOString();
  const items: NewsItem[] = [];
  let undated = 0;
  for (const block of blocks.slice(0, ITEMS_PER_CHECK)) {
    let title = decode(tag(block, 'title'));
    const description = decode(tag(block, 'description'));
    if (description && /^[A-Z][A-Za-z.\s]{0,12}\d{1,5}$/.test(title)) title = `${title}: ${description}`;
    title = title.slice(0, 300);
    const href = /<link[^>]*href="([^"]+)"/i.exec(block)?.[1];
    const url = safeUrl(decode(href || tag(block, 'link') || tag(block, 'guid')));
    const date =
      toIso(decode(tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated') || tag(block, 'dc:date') || tag(block, 'date'))) ||
      '';
    if (!date && undated++ >= (firstCheck ? 3 : 10)) continue;
    if (title && url) items.push({ title, url, published: date || feedDate });
  }
  return items;
}

async function fetchFeed(env: NewsEnv, feed: Feed, congress: number, firstCheck: boolean): Promise<NewsItem[]> {
  if (feed.kind === 'crs') {
    if (!env.CONGRESS_API_KEY) throw new Error('Missing CONGRESS_API_KEY secret');
    const url = new URL('https://api.congress.gov/v3/crsreport');
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', String(ITEMS_PER_CHECK));
    const res = await fetch(url.toString(), { headers: { 'X-Api-Key': env.CONGRESS_API_KEY, Accept: 'application/json' } });
    if (!res.ok) throw new Error(`Congress.gov API returned ${res.status}`);
    const data: any = await res.json();
    const list: any[] = data?.CRSReports ?? data?.CRSreports ?? data?.crsReports ?? [];
    return list
      .filter((r) => r?.id && r?.title)
      .map((r) => ({
        title: decode(String(r.title)).slice(0, 300),
        url: `https://www.congress.gov/crs-product/${encodeURIComponent(String(r.id))}`,
        published: toIso(String(r.publishDate || r.updateDate || '')) || new Date().toISOString(),
      }));
  }

  const res = await fetch(feed.url(congress), {
    headers: {
      'User-Agent': 'PolicyExplained/1.0 (+https://policyexplained.org)',
      Accept: feed.kind === 'federalRegister' ? 'application/json' : 'application/rss+xml, application/xml, text/xml',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`returned ${res.status}`);

  if (feed.kind === 'federalRegister') {
    // Documents filed for public inspection can carry a publication date a
    // few days ahead. Those wait until a check on or after that day.
    const today = new Date().toISOString().slice(0, 10);
    const data: any = await res.json();
    return (data?.results ?? [])
      .filter((d: any) => String(d?.publication_date || '') <= today)
      .map((d: any) => ({
        title: decode(String(d?.title || '')).slice(0, 300),
        url: safeUrl(String(d?.html_url || '')) || '',
        published: toIso(String(d?.publication_date || '')) || new Date().toISOString(),
      }))
      .filter((d: NewsItem) => d.title && d.url);
  }
  return parseFeed(await res.text(), new Date(), firstCheck);
}

// ---------- Linking headlines to bills ----------

const URL_TYPES: Record<string, string> = {
  'house-bill': 'hr',
  'senate-bill': 's',
  'house-resolution': 'hres',
  'senate-resolution': 'sres',
  'house-joint-resolution': 'hjres',
  'senate-joint-resolution': 'sjres',
  'house-concurrent-resolution': 'hconres',
  'senate-concurrent-resolution': 'sconres',
};

// "H.R. 1234", "S. 56", "H.J.Res. 7", "S.Con.Res. 3", "H. Res. 12"
const TITLE_BILL_RE =
  /(?<![A-Za-z.])(H\.?\s?R|S|H\.?\s?Res|S\.?\s?Res|H\.?\s?J\.?\s?Res|S\.?\s?J\.?\s?Res|H\.?\s?Con\.?\s?Res|S\.?\s?Con\.?\s?Res)\.?\s?(\d{1,5})\b/g;

export function billIdsFor(item: NewsItem, congress: number | null): string[] {
  const u = /\/bill\/(\d+)(?:st|nd|rd|th)-congress\/([a-z-]+)\/(\d+)/.exec(item.url);
  if (u && URL_TYPES[u[2]]) return [`${u[1]}-${URL_TYPES[u[2]]}-${u[3]}`];
  if (congress === null) return [];
  const ids = new Set<string>();
  for (const m of item.title.matchAll(TITLE_BILL_RE)) {
    const type = m[1].replace(/[.\s]/g, '').toLowerCase();
    ids.add(`${congress}-${type}-${m[2]}`);
  }
  return [...ids].slice(0, 5);
}

// ---------- Saving ----------

function rowsWritten(results: { meta?: any }[]): number {
  return results.reduce((sum, r) => sum + (Number(r?.meta?.rows_written) || 0), 0);
}

// A headline already saved keeps its row. Its date only moves earlier, when a
// later check finds an item's own date and the saved one was the check time,
// so a recheck writes nothing unless a date was wrong.
async function saveItems(env: NewsEnv, feed: Feed, items: NewsItem[], congress: number): Promise<number> {
  if (!items.length) return 0;
  const added = new Date().toISOString();
  const itemStmt = env.DB.prepare(
    `INSERT INTO news_items (id, source, feed, title, url, published, added) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET published = excluded.published WHERE excluded.published < news_items.published`
  );
  const billStmt = env.DB.prepare('INSERT OR IGNORE INTO news_bills (bill_id, item_id) VALUES (?, ?)');
  const statements: D1PreparedStatement[] = [];
  const billCongress = feed.billCongress ? feed.billCongress(congress) : null;
  for (const item of items) {
    const id = `${feed.key}|${item.url}`.slice(0, 500);
    const published = item.published > added ? added : item.published; // never a date in the future
    statements.push(itemStmt.bind(id, feed.source, feed.key, item.title, item.url, published, added));
    for (const billId of billIdsFor(item, billCongress)) statements.push(billStmt.bind(billId, id));
  }
  return rowsWritten(await env.DB.batch(statements));
}

async function checkedTimes(env: NewsEnv): Promise<Map<string, string>> {
  const { results } = await env.DB.prepare('SELECT key, value FROM sync_state WHERE key >= ? AND key < ?')
    .bind(STATE_PREFIX, `${STATE_PREFIX}~`)
    .all<{ key: string; value: string }>();
  return new Map(results.map((r) => [r.key.slice(STATE_PREFIX.length), r.value]));
}

// Checks the feed that was checked longest ago, if that was at least
// minAgeMs ago. Returns the rows written, for the daily write count.
export async function refreshStalestFeed(env: NewsEnv, congress: number, minAgeMs: number): Promise<number> {
  await ensureNewsSchema(env);
  const times = await checkedTimes(env);
  const lastChecked = (f: Feed) => Date.parse((times.get(f.key) || '').split(' ')[1] || '') || 0;
  const feed = [...FEEDS].sort((a, b) => lastChecked(a) - lastChecked(b))[0];
  if (Date.now() - lastChecked(feed) < minAgeMs) return 0;

  const now = new Date().toISOString();
  const save = (status: string) =>
    env.DB.prepare(
      'INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
    )
      .bind(`${STATE_PREFIX}${feed.key}`, status)
      .run();
  // Mark it checked first, so two runs at once don't both fetch it.
  await save(`checking ${now}`);
  try {
    const items = await fetchFeed(env, feed, congress, !times.get(feed.key)?.startsWith('ok'));
    const written = await saveItems(env, feed, items, congress);
    await save(`ok ${now} ${items.length}`);
    return written + 2;
  } catch (err) {
    console.error(`News feed ${feed.key} failed:`, err);
    await save(`error ${now} ${String((err as Error)?.message || err).slice(0, 120)}`);
    return 2;
  }
}

// Drops headlines older than KEEP_DAYS, a batch at a time.
export async function pruneNews(env: NewsEnv): Promise<number> {
  await ensureNewsSchema(env);
  const cutoff = new Date(Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const old = 'SELECT id FROM news_items WHERE published < ? ORDER BY published LIMIT 500';
  const results = await env.DB.batch([
    env.DB.prepare(`DELETE FROM news_bills WHERE item_id IN (${old})`).bind(cutoff),
    env.DB.prepare(`DELETE FROM news_items WHERE id IN (${old})`).bind(cutoff),
  ]);
  return rowsWritten(results);
}

// ---------- API ----------

const PAGE_SIZE = 30;

// GET /api/news?source=gao&page=2, or /api/news?bill=119-hr-1234, or
// /api/news?status=1 for when each feed was last checked.
export async function getNews(request: Request, env: NewsEnv): Promise<Response> {
  await ensureNewsSchema(env);
  const url = new URL(request.url);
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' };

  if (url.searchParams.get('status')) {
    const times = await checkedTimes(env);
    const feeds = FEEDS.map((f) => ({ feed: f.key, source: f.source, status: times.get(f.key) || 'not checked yet' }));
    return new Response(JSON.stringify({ feeds }), { headers: { ...headers, 'Cache-Control': 'no-store' } });
  }

  const bill = url.searchParams.get('bill') || '';
  if (bill) {
    if (!/^\d{2,3}-[a-z]{1,7}-\d{1,5}$/.test(bill)) return new Response(JSON.stringify({ items: [] }), { headers });
    const { results } = await env.DB.prepare(
      `SELECT n.source, n.title, n.url, n.published FROM news_bills b
       JOIN news_items n ON n.id = b.item_id
       WHERE b.bill_id = ? ORDER BY n.published DESC LIMIT 5`
    )
      .bind(bill)
      .all();
    return new Response(JSON.stringify({ items: results }), { headers });
  }

  const source = url.searchParams.get('source') || '';
  const page = Math.max(1, Math.min(20, Math.floor(Number(url.searchParams.get('page')) || 1)));
  const now = new Date().toISOString();
  const bySource = NEWS_SOURCES.includes(source as NewsSource);
  const where = bySource ? ' WHERE source = ? AND published <= ?' : ' WHERE published <= ?';
  const params: (string | number)[] = bySource ? [source, now] : [now];
  const { results } = await env.DB.prepare(
    `SELECT source, title, url, published FROM news_items${where}
     ORDER BY published DESC LIMIT ? OFFSET ?`
  )
    .bind(...params, PAGE_SIZE + 1, (page - 1) * PAGE_SIZE)
    .all();
  return new Response(
    JSON.stringify({ items: results.slice(0, PAGE_SIZE), more: results.length > PAGE_SIZE, page }),
    { headers }
  );
}
