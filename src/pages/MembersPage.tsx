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
import { useI18n, label } from '../i18n/I18nContext';

interface MembersPageProps {
  chamber: 'House' | 'Senate';
}

const MembersPage = ({ chamber }: MembersPageProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const state = searchParams.get('state') || '';
  const party = searchParams.get('party') || '';
  const [nameText, setNameText] = useState('');
  const [members, setMembers] = useState<Official[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [parties, setParties] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { m } = useI18n();
  const copy = chamber === 'House' ? m.members.house : m.members.senate;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchMembers({ chamber, state, party })
      .then((data) => {
        if (cancelled) return;
        setMembers(data.members || []);
        setStates(data.states || []);
        setParties(data.parties || []);
      })
      .catch((err) => {
        console.error('Failed to load members:', err);
        if (!cancelled) setError(true);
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
  const shown = needle ? members.filter((o) => o.name.toLowerCase().includes(needle)) : members;

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {copy.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {copy.intro}
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          size="small"
          label={m.members.searchByName}
          value={nameText}
          onChange={(e) => setNameText(e.target.value)}
          sx={{ minWidth: 220 }}
        />
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="state-label">{m.members.state}</InputLabel>
          <Select labelId="state-label" label={m.members.state} value={state} onChange={(e) => setParam('state', e.target.value)}>
            <MenuItem value="">{m.members.allStates}</MenuItem>
            {[...states]
              .sort((a, b) => label(m.states, a).localeCompare(label(m.states, b), m.locale))
              .map((s) => (
              <MenuItem key={s} value={s}>
                {label(m.states, s)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="party-label">{m.members.party}</InputLabel>
          <Select labelId="party-label" label={m.members.party} value={party} onChange={(e) => setParam('party', e.target.value)}>
            <MenuItem value="">{m.members.allParties}</MenuItem>
            {parties.map((p) => (
              <MenuItem key={p} value={p}>
                {label(m.parties, p)}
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
            {m.common.clearAll}
          </Button>
        )}
      </Stack>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress aria-label={m.members.loading} />
        </Box>
      ) : error ? (
        <Alert severity="error">{m.members.loadError}</Alert>
      ) : shown.length === 0 ? (
        <Alert severity="info">{m.members.noMatches}</Alert>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {m.members.count(shown.length)}
          </Typography>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
            {shown.map((o) => (
              <OfficialCard key={o.id} official={o} />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default MembersPage;
