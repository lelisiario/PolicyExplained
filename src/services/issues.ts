// The Issues section: one guide per issue, with every statement linked to a
// source. The text lives in public/data/issues.json, a plain file, so reading
// it uses no database and no AI. The question assistant reads the same file
// (assistant/src/policy_assistant/issues.py).

export interface Cited {
  text: string;
  cites: string[];
}

export interface Claim extends Cited {
  title: string;
  who: string;
}

export interface Issue {
  id: string;
  title: string;
  summary: string;
  checked: string;
  bill_search: string;
  bills: { id: string; label: string; title: string }[];
  short: Cited[];
  // What the policy would replace, so new costs aren't shown alone. "beside" is
  // for the assistant: the kind of claim this figure must appear next to, and
  // a shorter wording to show there.
  today?: (Cited & { title: string; beside?: { about: string; says: string[]; remind?: string; text?: string } })[];
  how: (Cited & { title: string })[];
  findings: { question: string; items: { study: string; text: string }[] }[];
  differ: Cited & { points: string[] };
  sides: { supporters: Claim[]; opponents: Claim[] };
  faq: { q: string; a: string; cites: string[] }[];
  studies: string[];
}

export interface IssueSource {
  short: string;
  kind: 'study' | 'bill' | 'statement' | 'official';
  title: string;
  url: string;
  year?: number;
  authors?: string;
  funding?: string;
  review?: string;
  note?: string;
  finding?: string;
}

export interface IssueData {
  issues: Issue[];
  sources: Record<string, IssueSource>;
}

let loaded: Promise<IssueData> | null = null;

export function fetchIssues(): Promise<IssueData> {
  if (!loaded) {
    loaded = fetch('/data/issues.json').then((res) => {
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      return res.json() as Promise<IssueData>;
    });
    // Try again next time if it didn't load.
    loaded.catch(() => {
      loaded = null;
    });
  }
  return loaded;
}

/** Every source an issue page links to, besides its studies, in page order. */
export function otherSources(issue: Issue): string[] {
  const cited = [
    ...issue.short,
    ...(issue.today ?? []),
    ...issue.how,
    issue.differ,
    ...issue.sides.supporters,
    ...issue.sides.opponents,
    ...issue.faq,
  ].flatMap((item) => item.cites);
  return [...new Set(cited)].filter((id) => !issue.studies.includes(id));
}
