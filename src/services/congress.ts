// Which Congresses the site keeps. Must match currentCongress(),
// CONGRESSES_TO_KEEP and FIRST_KEPT_CONGRESS in worker/index.ts.
const CONGRESSES_TO_KEEP = 4;
const FIRST_KEPT_CONGRESS = 117;

// A new Congress begins at noon Eastern on January 3 of an odd year (17:00 UTC).
export function currentCongress(now = new Date()): number {
  const year = now.getUTCFullYear();
  const congress = Math.floor((year - 1789) / 2) + 1;
  const beforeStart = year % 2 === 1 && now.getTime() < Date.UTC(year, 0, 3, 17);
  return beforeStart ? congress - 1 : congress;
}

export function oldestKeptCongress(now = new Date()): number {
  return Math.max(FIRST_KEPT_CONGRESS, currentCongress(now) - CONGRESSES_TO_KEEP + 1);
}

// The year the oldest kept Congress began, like 2021 for the 117th.
export function oldestKeptYear(now = new Date()): number {
  return 1789 + (oldestKeptCongress(now) - 1) * 2;
}
