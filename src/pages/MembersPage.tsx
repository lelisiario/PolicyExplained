import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import OfficialCard from '../components/OfficialCard';
import { fetchMembers } from '../services/members';
import { Official } from '../types/Official';

interface MembersPageProps {
  chamber: 'House' | 'Senate';
}

const COPY = {
  House: {
    title: 'House of Representatives',
    intro: 'The House has 435 voting members, each elected every two years to represent one district. Find yours by state.',
  },
  Senate: {
    title: 'Senators',
    intro: 'Each state has two senators, elected to six-year terms. Find yours by state.',
  },
};

const MembersPage = ({ chamber }: MembersPageProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const state = searchParams.get('state') || '';
  const party = searchParams.get('party') || '';
  const [nameText, setNameText] = useState('');
  const [members, setMembers] = useState<Official[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [parties, setParties] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchMembers({ chamber, state, party })
      .then((data) => {
        if (cancelled) return;
        setMembers(data.members || []);
        setStates(data.states || []);
        setParties(data.parties || []);
      })
      .catch((err) => {
        console.error('Failed to load members:', err);
        if (!cancelled) setError("Members of Congress couldn't load right now. Please try again later.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [chamber, state, party]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  // Name search filters the loaded list as you type.
  const needle = nameText.trim().toLowerCase();
  const shown = needle ? members.filter((m) => m.name.toLowerCase().includes(needle)) : members;

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {COPY[chamber].title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {COPY[chamber].intro}
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          size="small"
          label="Search by name"
          value={nameText}
          onChange={(e) => setNameText(e.target.value)}
          sx={{ minWidth: 220 }}
        />
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="state-label">State</InputLabel>
          <Select labelId="state-label" label="State" value={state} onChange={(e) => setParam('state', e.target.value)}>
            <MenuItem value="">All states</MenuItem>
            {states.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="party-label">Party</InputLabel>
          <Select labelId="party-label" label="Party" value={party} onChange={(e) => setParam('party', e.target.value)}>
            <MenuItem value="">All parties</MenuItem>
            {parties.map((p) => (
              <MenuItem key={p} value={p}>
                {p}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {(state || party || nameText) && (
          <Button
            onClick={() => {
              setNameText('');
              setSearchParams(new URLSearchParams());
            }}
          >
            Clear all
          </Button>
        )}
      </Stack>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress aria-label="Loading members" />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : shown.length === 0 ? (
        <Alert severity="info">No members match these filters.</Alert>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {shown.length} {shown.length === 1 ? 'member' : 'members'}
          </Typography>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
            {shown.map((m) => (
              <OfficialCard key={m.id} official={m} />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default MembersPage;
