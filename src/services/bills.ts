import { BillDetail, BillFilters, BillListResponse } from '../types/Legislation';

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data: any = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export interface BillQuery {
  search?: string;
  chamber?: string;
  status?: string;
  congress?: string;
  topic?: string;
  sponsor?: string;
  committee?: string;
  sort?: string;
  page?: number;
}

export function fetchBills(query: BillQuery): Promise<BillListResponse> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '' && value !== null) params.set(key, String(value));
  }
  return getJson<BillListResponse>(`/api/bills?${params.toString()}`);
}

export function fetchBill(id: string): Promise<{ bill: BillDetail }> {
  return getJson<{ bill: BillDetail }>(`/api/bills/${encodeURIComponent(id)}`);
}

export function fetchBillFilters(): Promise<BillFilters> {
  return getJson<BillFilters>('/api/bill-filters');
}

// Link to the bill's own page on Congress.gov.
const TYPE_PATHS: Record<string, string> = {
  hr: 'house-bill',
  s: 'senate-bill',
  hres: 'house-resolution',
  sres: 'senate-resolution',
  hjres: 'house-joint-resolution',
  sjres: 'senate-joint-resolution',
  hconres: 'house-concurrent-resolution',
  sconres: 'senate-concurrent-resolution',
};

export function ordinal(n: number): string {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function congressGovUrl(congress: number, type: string | undefined, number: string): string | null {
  const path = type ? TYPE_PATHS[type.toLowerCase()] : undefined;
  if (!path) return null;
  return `https://www.congress.gov/bill/${ordinal(congress)}-congress/${path}/${number}`;
}

// Shows dates like "Dec 11, 2026" without shifting a day because of time zones.
// Browsers have no Haitian Creole date or number data, so those are written here.
const HT_MONTHS = ['janvye', 'fevriye', 'mas', 'avril', 'me', 'jen', 'jiyè', 'out', 'septanm', 'oktòb', 'novanm', 'desanm'];
// Some browsers ship without Punjabi month names and show "2026 M06 10", so Punjabi is written here too.
const PA_MONTHS = ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'];

export function formatDate(value: string | null | undefined, locale = 'en-US'): string {
  if (!value) return '';
  const [y, m, d] = value.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return value;
  if (locale.startsWith('ht')) return `${d} ${HT_MONTHS[m - 1]} ${y}`;
  if (locale.startsWith('pa')) return `${d} ${PA_MONTHS[m - 1]} ${y}`;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// Haitian Creole groups thousands with a space, like French (12 345).
export function formatNumber(n: number, locale = 'en-US'): string {
  return n.toLocaleString(locale.startsWith('ht') ? 'fr-HT' : locale);
}
