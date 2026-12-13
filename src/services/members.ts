import { OfficialDetail, OfficialListResponse } from '../types/Official';
import { en, Messages } from '../i18n/en';

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data: any = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export function fetchMembers(query: { chamber?: string; state?: string; party?: string; search?: string }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  return getJson<OfficialListResponse>(`/api/members?${params.toString()}`);
}

export function fetchMember(id: string) {
  return getJson<{ member: OfficialDetail }>(`/api/members/${encodeURIComponent(id)}`);
}

// "Democratic" -> "D", "Republican" -> "R", "Independent" -> "I"
export function partyLetter(party: string): string {
  return party ? party.charAt(0).toUpperCase() : '';
}

export function seatLabel(chamber: string, state: string, district: number | null, m: Messages = en): string {
  const place = m.states[state] || state;
  if (chamber === 'Senate') return m.members.senatorFrom(place);
  if (district === 0 || district === null) return m.members.repAtLarge(place);
  return m.members.repForDistrict(place, district);
}
