import { Bill } from '../types/Legislation';

export interface BillTranslation {
  status: 'ok' | 'limit' | 'unavailable' | 'error';
  lang: string;
  title?: string;
  latest_action?: string | null;
  summary?: string | null;
  summary_too_long?: boolean;
}

// Translates one bill's title, latest action and official summary. The server
// saves each translation, so a bill is only translated once per language.
export async function fetchBillTranslation(id: string, lang: string): Promise<BillTranslation> {
  const response = await fetch(`/api/bills/${encodeURIComponent(id)}/translation?lang=${encodeURIComponent(lang)}`);
  if (!response.ok) return { status: 'error', lang };
  return response.json();
}

interface SavedTranslation {
  source_title: string | null;
  title: string | null;
  source_action: string | null;
  latest_action: string | null;
}

// Lists show translations that already exist, without starting new ones,
// so browsing a long list never uses up the daily translation allowance.
export async function fetchSavedTranslations(ids: string[], lang: string): Promise<Record<string, SavedTranslation>> {
  if (ids.length === 0) return {};
  const params = new URLSearchParams({ lang, ids: ids.slice(0, 60).join(',') });
  const response = await fetch(`/api/bill-translations?${params.toString()}`);
  if (!response.ok) return {};
  const data: any = await response.json().catch(() => ({}));
  return data.translations || {};
}

// Swaps in a saved translation only where it was made from the same English text.
export function applySavedTranslations<T extends Bill>(bills: T[], saved: Record<string, SavedTranslation>): T[] {
  return bills.map((bill) => {
    const t = saved[bill.id];
    if (!t) return bill;
    const next = { ...bill };
    if (t.title && t.source_title === bill.title) next.title = t.title;
    if (t.latest_action && t.source_action === bill.latest_action) next.latest_action = t.latest_action;
    return next;
  });
}
