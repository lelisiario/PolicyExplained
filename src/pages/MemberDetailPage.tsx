import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Chip, CircularProgress, Divider, Link, Stack, Typography } from '@mui/material';
import LegislationCard from '../components/LegislationCard';
import { fetchMember, seatLabel } from '../services/members';
import { formatNumber } from '../services/bills';
import { OfficialDetail } from '../types/Official';
import TrackButton from '../components/TrackButton';
import { useI18n, label } from '../i18n/I18nContext';
import { useTranslatedBills } from '../i18n/useTranslatedBills';
import { Bill } from '../types/Legislation';

const MemberDetailPage = () => {
  const { id = '' } = useParams();
  const [member, setMember] = useState<OfficialDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { m } = useI18n();
  const recentBills: Bill[] = (member?.recent_bills || []).map((b) => ({
    id: b.id,
    bill_number: b.bill_number,
    congress: b.congress,
    title: b.title,
    chamber: member?.chamber || '',
    status: b.status,
    introduced_date: b.introduced_date,
    update_date: null,
    latest_action: b.latest_action,
    latest_action_date: null,
  }));
  const shownBills = useTranslatedBills(recentBills);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchMember(id)
      .then((data) => {
        if (!cancelled) setMember(data.member);
      })
      .catch((err) => {
        console.error('Failed to load member:', err);
        if (!cancelled) setError(true);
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
        <CircularProgress aria-label={m.member.loading} />
      </Box>
    );
  }

  if (error || !member) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {m.member.notFound}
        </Alert>
        <Button component={RouterLink} to="/elected-officials">
          {m.member.backToOfficials}
        </Button>
      </Box>
    );
  }

  const backTo = member.chamber === 'Senate' ? '/senators' : '/house-of-representatives';

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Button component={RouterLink} to={backTo} sx={{ mb: 2 }}>
        {member.chamber === 'Senate' ? m.member.backToSenators : m.member.backToHouse}
      </Button>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { sm: 'center' }, mb: 3 }}>
        <Avatar src={member.image_url || undefined} alt="" sx={{ width: 120, height: 120 }}>
          {member.name.charAt(0)}
        </Avatar>
        <div>
          <Typography variant="h4" component="h1">
            {member.name}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 1 }}>
            {seatLabel(member.chamber, member.state, member.district, m)}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
            <Chip label={label(m.parties, member.party)} />
            {member.serving_since && <Chip label={m.member.since(member.serving_since)} variant="outlined" />}
            {!member.is_current && <Chip label={m.member.notServing} variant="outlined" />}
          </Stack>
          <Box sx={{ mt: 2 }}>
            <TrackButton type="member" id={member.id} />
          </Box>
        </div>
      </Stack>

      <Box
        component="dl"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, rowGap: 1, columnGap: 2, mb: 3, '& dt': { fontWeight: 'bold' }, '& dd': { m: 0 } }}
      >
        {member.sponsored_count !== null && (
          <>
            <dt>{m.member.sponsored}</dt>
            <dd>{formatNumber(member.sponsored_count, m.locale)}</dd>
          </>
        )}
        {member.cosponsored_count !== null && (
          <>
            <dt>{m.member.cosponsored}</dt>
            <dd>{formatNumber(member.cosponsored_count, m.locale)}</dd>
          </>
        )}
        {member.phone && (
          <>
            <dt>{m.member.phone}</dt>
            <dd>
              <Link href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}>{member.phone}</Link>
            </dd>
          </>
        )}
        {member.office && (
          <>
            <dt>{m.member.office}</dt>
            <dd>{member.office}</dd>
          </>
        )}
        {member.website && (
          <>
            <dt>{m.member.website}</dt>
            <dd>
              <Link href={member.website} target="_blank" rel="noopener noreferrer">
                {member.website.replace(/^https:\/\//, '').replace(/\/$/, '')}
              </Link>
            </dd>
          </>
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Typography variant="h5" component="h2" gutterBottom>
        {m.member.recentBills}
      </Typography>
      {member.recent_bills.length === 0 ? (
        <Typography color="text.secondary">{m.member.noRecent}</Typography>
      ) : (
        shownBills.map((b) => <LegislationCard key={b.id} bill={b} />)
      )}
      {member.recent_bills.length > 0 && (
        <Typography variant="body2" color="text.secondary">
          {m.member.showingRecent}
        </Typography>
      )}
    </Box>
  );
};

export default MemberDetailPage;
