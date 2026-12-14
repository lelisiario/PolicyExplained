export interface ReportInput {
  message: string;
  email: string;
  page: string;
  bill_id?: string;
  lang: string;
  website: string; // hidden field; only bots fill it in
  elapsed_ms: number;
}

export type ReportResult = 'ok' | 'too_many' | 'bad_email' | 'error';

// Sends a reader's report of a mistake. Nothing is emailed; the site owner
// reads reports on the owner-only /usage page.
export async function sendReport(input: ReportInput): Promise<ReportResult> {
  try {
    const response = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (response.ok) return 'ok';
    if (response.status === 429) return 'too_many';
    const data: any = await response.json().catch(() => ({}));
    return data.error === 'bad_email' ? 'bad_email' : 'error';
  } catch {
    return 'error';
  }
}
