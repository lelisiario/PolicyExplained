import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Box, Button, Chip, CircularProgress, Divider, Link, Stack, Typography } from '@mui/material';
import { congressGovUrl, fetchBill, formatDate, ordinal } from '../services/bills';
import { BillDetail } from '../types/Legislation';
import TrackButton from '../components/TrackButton';
import { statusStyle } from '../theme';

const BillDetailPage = () => {
  const { id = '' } = useParams();
  const [bill, setBill] = useState<BillDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchBill(id)
      .then((data) => {
        if (!cancelled) setBill(data.bill);
      })
      .catch((err) => {
        console.error('Failed to load bill:', err);
        if (!cancelled) setError("We couldn't find that bill, or it couldn't load right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress aria-label="Loading bill" />
      </Box>
    );
  }

  if (error || !bill) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button component={RouterLink} to="/legislation">
          Back to all bills
        </Button>
      </Box>
    );
  }

  const number = bill.bill_number.split(' ').pop() || '';
  const officialUrl = congressGovUrl(bill.congress, bill.bill_type, number);
  const summaryNote = bill.official_summary
    ? [bill.official_summary.label, formatDate(bill.official_summary.date)].filter(Boolean).join(', ')
    : '';

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Button component={RouterLink} to="/legislation" sx={{ mb: 2 }}>
        Back to all bills
      </Button>

      <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', rowGap: 1 }}>
        <Chip label={bill.bill_number} sx={{ fontWeight: 'bold' }} />
        <Chip label={bill.status} sx={{ backgroundColor: statusStyle(bill.status).bg, color: statusStyle(bill.status).fg }} />
        <Chip label={bill.chamber} variant="outlined" />
        <Chip label={`${ordinal(bill.congress)} Congress`} variant="outlined" />
        {bill.policy_area && <Chip label={bill.policy_area} variant="outlined" />}
      </Stack>

      <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}>
        {bill.title}
      </Typography>

      <Box sx={{ mb: 3 }}>
        <TrackButton type="bill" id={bill.id} />
      </Box>

      <Box
        component="dl"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, rowGap: 1, columnGap: 2, mb: 3, '& dt': { fontWeight: 'bold' }, '& dd': { m: 0 } }}
      >
        {bill.sponsor && (
          <>
            <dt>Sponsor</dt>
            <dd>
              {bill.sponsor.bioguide_id ? (
                <Link component={RouterLink} to={`/members/${bill.sponsor.bioguide_id}`}>
                  {bill.sponsor.name}
                </Link>
              ) : (
                bill.sponsor.name
              )}
            </dd>
          </>
        )}
        {bill.cosponsor_count !== null && (
          <>
            <dt>Cosponsors</dt>
            <dd>{bill.cosponsor_count}</dd>
          </>
        )}
        {bill.introduced_date && (
          <>
            <dt>Introduced</dt>
            <dd>{formatDate(bill.introduced_date)}</dd>
          </>
        )}
        {bill.latest_action && (
          <>
            <dt>Latest action</dt>
            <dd>
              {bill.latest_action_date ? `${formatDate(bill.latest_action_date)}: ` : ''}
              {bill.latest_action}
            </dd>
          </>
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      {bill.plain_english_summary && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            In plain English
          </Typography>
          <Typography>{bill.plain_english_summary}</Typography>
        </Box>
      )}

      <Typography variant="h5" component="h2" gutterBottom>
        Official summary
      </Typography>
      {bill.official_summary ? (
        <>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Written by the Congressional Research Service
            {summaryNote ? ` (${summaryNote})` : ''}
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-line' }}>{bill.official_summary.text}</Typography>
        </>
      ) : (
        <Typography color="text.secondary">
          No official summary yet. Summaries are usually added a few weeks after a bill is introduced.
        </Typography>
      )}

      {officialUrl && (
        <Typography sx={{ mt: 3 }}>
          <Link href={officialUrl} target="_blank" rel="noopener noreferrer">
            Read the full bill on Congress.gov
          </Link>
        </Typography>
      )}
    </Box>
  );
};

export default BillDetailPage;
