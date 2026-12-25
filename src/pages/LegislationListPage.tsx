import { useEffect, useState, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  ListSubheader,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LegislationCard from '../components/LegislationCard';
import OlderBillsNote from '../components/OlderBillsNote';
import { fetchBillFilters, fetchBills, formatNumber } from '../services/bills';
import { partyLetter } from '../services/members';
import { Bill, BillFilters, SponsorOption } from '../types/Legislation';
import { useI18n, label } from '../i18n/I18nContext';
import { useTranslatedBills } from '../i18n/useTranslatedBills';

// Filters live in the page address (for example /legislation?search=health&chamber=House),
// so a filtered list can be bookmarked or shared.
const FILTER_KEYS = ['search', 'chamber', 'status', 'congress', 'topic', 'sponsor', 'committee', 'sort'] as const;

const sponsorLabel = (s: SponsorOption) => {
  const tag = [partyLetter(s.party), s.state].filter(Boolean).join('-');
  return tag ? `${s.name} (${tag})` : s.name;
};

const CHAMBER_ORDER = ['House', 'Senate', 'Joint'];

export const LegislationListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [bills, setBills] = useState<Bill[]>([]);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [filters, setFilters] = useState<BillFilters | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { m } = useI18n();
  const shownBills = useTranslatedBills(bills);

  const search = searchParams.get('search') || '';
  const chamber = searchParams.get('chamber') || '';
  const status = searchParams.get('status') || '';
  const congress = searchParams.get('congress') || '';
  const topic = searchParams.get('topic') || '';
  const sponsor = searchParams.get('sponsor') || '';
  const committee = searchParams.get('committee') || '';
  const sort = searchParams.get('sort') || 'updated';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const [searchText, setSearchText] = useState(search);
  useEffect(() => setSearchText(search), [search]);

  useEffect(() => {
    fetchBillFilters()
      .then(setFilters)
      .catch((err) => console.error('Failed to load filters:', err));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchBills({ search, chamber, status, congress, topic, sponsor, committee, sort, page })
      .then((data) => {
        if (cancelled) return;
        setBills(data.bills || []);
        setTotal(data.total || 0);
        setPageSize(data.pageSize || 20);
      })
      .catch((err) => {
        console.error('Failed to fetch bills:', err);
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [search, chamber, status, congress, topic, sponsor, committee, sort, page]);

  const updateParam = (key: (typeof FILTER_KEYS)[number], value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page'); // new filters start on page 1
    setSearchParams(next);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    updateParam('search', searchText.trim());
  };

  const clearAll = () => {
    setSearchText('');
    setSearchParams(new URLSearchParams());
  };

  const goToPage = (_: unknown, value: number) => {
    const next = new URLSearchParams(searchParams);
    if (value > 1) next.set('page', String(value));
    else next.delete('page');
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const hasFilters = Boolean(search || chamber || status || congress || topic || sponsor || committee);

  const sponsorOptions = filters?.sponsors || [];
  const selectedSponsor = sponsorOptions.find((s) => s.id === sponsor) || null;
  const committees = filters?.committees || [];
  const committeeGroups = CHAMBER_ORDER.map((c) => ({
    chamber: c,
    items: committees.filter((item) => item.chamber === c),
  })).filter((g) => g.items.length > 0);
  // Sponsor and committee details are filled in over time in the background.
  const stillLoadingNote = Boolean(sponsor || committee);

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {m.legislation.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {m.legislation.intro}
      </Typography>
      {m.legislation.englishSearchNote && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: -2, mb: 3 }}>
          {m.legislation.englishSearchNote}
        </Typography>
      )}

      <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          label={m.legislation.searchLabel}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder={m.legislation.searchPlaceholder}
        />
        <Button type="submit" variant="contained">
          {m.common.search}
        </Button>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="chamber-label">{m.legislation.chamber}</InputLabel>
          <Select labelId="chamber-label" label={m.legislation.chamber} value={chamber} onChange={(e) => updateParam('chamber', e.target.value)}>
            <MenuItem value="">{m.legislation.bothChambers}</MenuItem>
            {(filters?.chambers || ['House', 'Senate']).map((c) => (
              <MenuItem key={c} value={c}>
                {label(m.chambers, c)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel id="status-label">{m.legislation.status}</InputLabel>
          <Select labelId="status-label" label={m.legislation.status} value={status} onChange={(e) => updateParam('status', e.target.value)}>
            <MenuItem value="">{m.legislation.anyStatus}</MenuItem>
            {(filters?.statuses || []).map((s) => (
              <MenuItem key={s} value={s}>
                {label(m.statuses, s)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="congress-label">{m.legislation.congress}</InputLabel>
          <Select labelId="congress-label" label={m.legislation.congress} value={congress} onChange={(e) => updateParam('congress', e.target.value)}>
            <MenuItem value="">{m.legislation.anyCongress}</MenuItem>
            {(filters?.congresses || []).map((c) => (
              <MenuItem key={c} value={String(c)}>
                {m.bills.congress(c)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel id="sort-label">{m.legislation.sortBy}</InputLabel>
          <Select labelId="sort-label" label={m.legislation.sortBy} value={sort} onChange={(e) => updateParam('sort', e.target.value === 'updated' ? '' : e.target.value)}>
            <MenuItem value="updated">{m.legislation.sortLatest}</MenuItem>
            <MenuItem value="introduced">{m.legislation.sortIntroduced}</MenuItem>
          </Select>
        </FormControl>

      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <FormControl size="small" sx={{ minWidth: 200, flex: 1 }}>
          <InputLabel id="topic-label">{m.legislation.topic}</InputLabel>
          <Select labelId="topic-label" label={m.legislation.topic} value={topic} onChange={(e) => updateParam('topic', e.target.value)}>
            <MenuItem value="">{m.legislation.anyTopic}</MenuItem>
            {[...(filters?.topics || [])]
              .sort((a, b) => label(m.policyAreas, a).localeCompare(label(m.policyAreas, b), m.locale))
              .map((t) => (
              <MenuItem key={t} value={t}>
                {label(m.policyAreas, t)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Autocomplete
          size="small"
          sx={{ minWidth: 220, flex: 1 }}
          options={sponsorOptions}
          value={selectedSponsor}
          onChange={(_, value) => updateParam('sponsor', value ? value.id : '')}
          getOptionLabel={sponsorLabel}
          isOptionEqualToValue={(a, b) => a.id === b.id}
          groupBy={(s) => label(m.chambers, s.chamber)}
          renderInput={(params) => <TextField {...params} label={m.legislation.sponsor} placeholder={m.legislation.sponsorPlaceholder} />}
          noOptionsText={m.legislation.noSponsors}
        />

        <FormControl size="small" sx={{ minWidth: 200, flex: 1 }} disabled={committeeGroups.length === 0 && !committee}>
          <InputLabel id="committee-label">{m.legislation.committee}</InputLabel>
          <Select
            labelId="committee-label"
            label={m.legislation.committee}
            value={committees.some((c) => c.code === committee) ? committee : ''}
            onChange={(e) => updateParam('committee', e.target.value)}
            MenuProps={{ PaperProps: { sx: { maxHeight: 420 } } }}
          >
            <MenuItem value="">{m.legislation.anyCommittee}</MenuItem>
            {committeeGroups.flatMap((g) => [
              <ListSubheader key={`h-${g.chamber}`}>{label(m.chambers, g.chamber)}</ListSubheader>,
              ...g.items.map((c) => (
                <MenuItem key={c.code} value={c.code}>
                  {c.name}
                </MenuItem>
              )),
            ])}
          </Select>
        </FormControl>

        {hasFilters && (
          <Button onClick={clearAll} sx={{ alignSelf: { sm: 'center' } }}>
            {m.common.clearAll}
          </Button>
        )}
      </Stack>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress aria-label={m.legislation.loadingBills} />
        </Box>
      ) : error ? (
        <Alert severity="error">{m.legislation.loadError}</Alert>
      ) : bills.length === 0 ? (
        <Alert severity="info">
          {hasFilters ? m.legislation.noMatches : m.legislation.noneYet}
          {stillLoadingNote && m.legislation.stillLoading} <OlderBillsNote />
        </Alert>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {m.legislation.count(formatNumber(total, m.locale), total, search)}
          </Typography>
          {shownBills.map((bill) => (
            <LegislationCard key={bill.id} bill={bill} />
          ))}
          {pageCount > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={pageCount} page={Math.min(page, pageCount)} onChange={goToPage} color="primary" />
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default LegislationListPage;
