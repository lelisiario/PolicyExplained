export interface Sides {
  supporters: { who: string; points: string[] };
  critics: { who: string; points: string[] };
}

export interface BillExplainer {
  // "ok"; "limit" when today's free AI share is used up; "none" when the bill
  // has no official summary yet; "error".
  status: 'ok' | 'limit' | 'none' | 'error';
  lang: string;
  plain: string | null;
  sides: Sides | null;
  report: { citation: string; url: string } | null;
}

// The bill in plain words, and what each side says when a committee report
// has both. Written once by the server from official text and saved.
export async function fetchBillExplainer(id: string, lang: string): Promise<BillExplainer> {
  const response = await fetch(`/api/bills/${encodeURIComponent(id)}/explainer?lang=${encodeURIComponent(lang)}`);
  if (!response.ok) return { status: 'error', lang: 'en', plain: null, sides: null, report: null };
  return response.json();
}
