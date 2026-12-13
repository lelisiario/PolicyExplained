import type { User } from 'firebase/auth';
import { Official } from '../types/Official';
import { en, Messages } from '../i18n/en';

export interface DistrictResult {
  state: string;
  district: number | null; // null means one at-large seat
  congress?: number | null;
  matched_address?: string;
  members: Official[];
}

export interface SavedDistrict {
  saved: boolean;
  state?: string;
  district?: number | null;
  members: Official[];
}

async function readJson(response: Response) {
  const data: any = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed with status ${response.status}`);
  return data;
}

// The address goes to our server, which asks the U.S. Census Bureau for the district.
// Nothing about the address is saved.
export async function findRepresentatives(address: string): Promise<DistrictResult> {
  const response = await fetch(`/api/representatives?address=${encodeURIComponent(address)}`);
  return readJson(response);
}

async function authed(user: User, init: RequestInit = {}) {
  const token = await user.getIdToken();
  const response = await fetch('/api/me/district', {
    ...init,
    headers: { ...(init.headers || {}), Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  return readJson(response);
}

export function fetchMyDistrict(user: User): Promise<SavedDistrict> {
  return authed(user);
}

// Saves only the state and district, never the street address.
export function saveMyDistrict(user: User, state: string, district: number | null): Promise<SavedDistrict> {
  return authed(user, { method: 'PUT', body: JSON.stringify({ state, district }) });
}

export function removeMyDistrict(user: User): Promise<void> {
  return authed(user, { method: 'DELETE' });
}

export function districtLabel(state: string, district: number | null | undefined, m: Messages = en): string {
  const place = m.states[state] || state;
  return district ? m.reps.district(place, district) : m.reps.atLarge(place);
}
