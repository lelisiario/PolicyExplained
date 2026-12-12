export interface Official {
  id: string; // Congress.gov bioguide ID, like "S000123"
  name: string;
  state: string;
  party: string;
  chamber: 'House' | 'Senate' | string;
  image_url: string | null;
  district: number | null;
}

export interface OfficialBill {
  id: string;
  bill_number: string;
  congress: number;
  title: string;
  introduced_date: string | null;
  latest_action: string | null;
  status: string;
}

export interface OfficialDetail extends Official {
  serving_since: number | null;
  website: string | null;
  phone: string | null;
  office: string | null;
  sponsored_count: number | null;
  cosponsored_count: number | null;
  is_current: boolean;
  recent_bills: OfficialBill[];
}

export interface OfficialListResponse {
  members: Official[];
  states: string[];
  parties: string[];
}
