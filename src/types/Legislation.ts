export interface Bill {
  id: string;
  bill_number: string;
  congress: number;
  title: string;
  summary?: string;
  plain_english_summary?: string | null;
  chamber: string;
  status: string;
  sponsor_id?: string;
  introduced_date: string | null;
  update_date: string | null;
  bill_type?: string;
  latest_action?: string | null;
  latest_action_date?: string | null;
}

export interface BillSponsor {
  name: string;
  party: string;
  state: string;
  bioguide_id: string;
}

export interface BillDetail extends Bill {
  policy_area: string | null;
  sponsor: BillSponsor | null;
  cosponsor_count: number | null;
  official_summary: { text: string; date: string; label: string } | null;
}

export interface BillListResponse {
  bills: Bill[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SponsorOption {
  id: string;
  name: string;
  state: string;
  party: string;
  chamber: string;
}

export interface CommitteeOption {
  code: string;
  name: string;
  chamber: string;
}

export interface BillFilters {
  congresses: number[];
  statuses: string[];
  chambers: string[];
  topics?: string[];
  sponsors?: SponsorOption[];
  committees?: CommitteeOption[];
}
