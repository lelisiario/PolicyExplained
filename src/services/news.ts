export type NewsSource = 'congress' | 'govinfo' | 'fedreg' | 'cbo' | 'gao' | 'crs';

export interface NewsItem {
  source: NewsSource;
  title: string;
  url: string;
  published: string;
}

// Official names, kept in English in every language like "Congress.gov".
export const NEWS_SOURCE_NAMES: Record<NewsSource, string> = {
  congress: 'Congress.gov',
  govinfo: 'GovInfo',
  fedreg: 'Federal Register',
  cbo: 'Congressional Budget Office',
  gao: 'Government Accountability Office',
  crs: 'Congressional Research Service',
};

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return (await response.json()) as T;
}

export function fetchNews(source: string, page: number): Promise<{ items: NewsItem[]; more: boolean }> {
  const params = new URLSearchParams({ page: String(page) });
  if (source) params.set('source', source);
  return getJson(`/api/news?${params.toString()}`);
}

export function fetchBillNews(billId: string): Promise<{ items: NewsItem[] }> {
  return getJson(`/api/news?bill=${encodeURIComponent(billId)}`);
}
