// ---------- Limits that keep the site up on the free plan ----------
//
// Everyone shares one daily allowance of database reads, AI and Congress.gov
// requests. These limits stop one visitor, or one script, from using it up.
//
// Visitors are told apart by their connection's address, only inside
// Cloudflare's rate limiter, which forgets it within a minute. Nothing about
// a visitor is saved in the database.
//
// People at a school or library often share one address, so the limits are
// well above what one person does, and what's already saved or cached never
// counts against the stricter one.

import type { RateLimit } from '@cloudflare/workers-types';

export interface LimitEnv {
  // Any request to /api/*.
  API_LIMITER?: RateLimit;
  // Work that costs part of a daily allowance: a new AI text, a new lookup at
  // Congress.gov or the Census Bureau, a bill list that isn't cached, a save.
  COSTLY_LIMITER?: RateLimit;
}

export type CostlyWork = 'ai' | 'lookup' | 'list' | 'address' | 'save';

// The visitor's address, or null for the site's own calls (the assistant
// reads bills through a service binding, which has no visitor address).
// Someone with an IPv6 connection has a huge block of addresses, so the block
// counts as one visitor.
export function visitorAddress(request: Request): string | null {
  const ip = (request.headers.get('CF-Connecting-IP') || '').trim().toLowerCase();
  if (!ip) return null;
  if (!ip.includes(':')) return ip;
  const v4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip);
  if (v4) return v4[1];
  const [head, tail] = ip.split('::');
  const start = head ? head.split(':') : [];
  const end = tail ? tail.split(':') : [];
  const groups = tail === undefined ? start : [...start, ...Array(Math.max(0, 8 - start.length - end.length)).fill('0'), ...end];
  return `${groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, '')).join(':')}::/64`;
}

// Whether this request is within a limit. If the limiter isn't set up or has
// trouble, the request goes through.
export async function withinLimit(limiter: RateLimit | undefined, request: Request, what: string): Promise<boolean> {
  const visitor = visitorAddress(request);
  if (!limiter || !visitor) return true;
  try {
    return (await limiter.limit({ key: `${what}:${visitor}` })).success;
  } catch (err) {
    console.error('Rate limiter unavailable:', err);
    return true;
  }
}

export function mayDo(env: LimitEnv, request: Request, what: CostlyWork): Promise<boolean> {
  return withinLimit(env.COSTLY_LIMITER, request, what);
}

// How much of a daily AI allowance may be used by this time of day: half at
// midnight UTC, when it resets, and the rest a little at a time. So a script
// can't use up the whole day at once, and there's always more on the way.
export function openByNow(dailyAllowance: number, now = new Date()): number {
  const dayStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const passed = (now.getTime() - dayStart) / 86_400_000;
  return Math.floor(dailyAllowance * (0.5 + 0.5 * passed));
}

// The one way the site writes a bill's id, like "119-hr-1", or null when it
// isn't one. "0119-HR-001" is the same bill, and must not be looked up,
// translated and saved a second time.
const BILL_TYPES = new Set(['hr', 's', 'hres', 'sres', 'hjres', 'sjres', 'hconres', 'sconres']);
export function cleanBillId(id: string): string | null {
  const m = /^0*([1-9]\d{0,2})-([a-z]+)-0*([1-9]\d{0,4})$/.exec(id.trim().toLowerCase());
  return m && BILL_TYPES.has(m[2]) ? `${m[1]}-${m[2]}-${m[3]}` : null;
}
