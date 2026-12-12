import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';

export type TrackedType = 'bill' | 'member';

export interface TrackedBill {
  id: string;
  tracked_at: string;
  bill_number: string | null;
  congress: number | null;
  title: string | null;
  chamber: string | null;
  status: string | null;
  introduced_date: string | null;
  update_date: string | null;
  latest_action: string | null;
  latest_action_date: string | null;
}

export interface TrackedMember {
  id: string;
  tracked_at: string;
  name: string | null;
  state: string | null;
  party: string | null;
  chamber: string | null;
  image_url: string | null;
  district: number | null;
}

interface TrackedContextType {
  bills: TrackedBill[];
  members: TrackedMember[];
  loading: boolean;
  isTracked: (type: TrackedType, id: string) => boolean;
  track: (type: TrackedType, id: string) => Promise<void>;
  untrack: (type: TrackedType, id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export const TrackedContext = createContext<TrackedContextType | null>(null);

// Keeps the signed-in user's tracked bills and officials in one place so every
// Track button and the Dashboard agree.
export const TrackedProvider = ({ children }: { children: ReactNode }) => {
  const auth = useContext(AuthContext);
  const user = auth?.currentUser ?? null;
  const [bills, setBills] = useState<TrackedBill[]>([]);
  const [members, setMembers] = useState<TrackedMember[]>([]);
  const [loading, setLoading] = useState(false);

  const authFetch = useCallback(
    async (url: string, init: RequestInit = {}) => {
      if (!user) throw new Error('Please sign in.');
      const token = await user.getIdToken();
      const response = await fetch(url, {
        ...init,
        headers: { ...(init.headers || {}), Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      const data: any = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Request failed with status ${response.status}`);
      return data;
    },
    [user]
  );

  const refresh = useCallback(async () => {
    if (!user) {
      setBills([]);
      setMembers([]);
      return;
    }
    setLoading(true);
    try {
      const data = await authFetch('/api/me/tracked');
      setBills(data.bills || []);
      setMembers(data.members || []);
    } catch (err) {
      console.error('Failed to load tracked items:', err);
    } finally {
      setLoading(false);
    }
  }, [user, authFetch]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isTracked = (type: TrackedType, id: string) =>
    type === 'bill' ? bills.some((b) => b.id === id) : members.some((m) => m.id === id);

  const track = async (type: TrackedType, id: string) => {
    await authFetch('/api/me/tracked', { method: 'POST', body: JSON.stringify({ type, id }) });
    await refresh();
  };

  const untrack = async (type: TrackedType, id: string) => {
    await authFetch(`/api/me/tracked/${type}/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await refresh();
  };

  return (
    <TrackedContext.Provider value={{ bills, members, loading, isTracked, track, untrack, refresh }}>
      {children}
    </TrackedContext.Provider>
  );
};

export default TrackedProvider;
