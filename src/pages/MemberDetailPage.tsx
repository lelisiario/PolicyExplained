import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Chip, CircularProgress, Divider, Link, Stack, Typography } from '@mui/material';
import LegislationCard from '../components/LegislationCard';
import { fetchMember, seatLabel } from '../services/members';
import { OfficialDetail } from '../types/Official';
import TrackButton from '../components/TrackButton';

const MemberDetailPage = () => {
  const { id = '' } = useParams();
  const [member, setMember] = useState<OfficialDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchMember(id)
      .then((data) => {
        if (!cancelled) setMember(data.member);
      })
      .catch((err) => {
        console.error('Failed to load member:', err);
        if (!cancelled) setError("We couldn't find that member of Congress, or their page couldn't load right now.");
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
        <CircularProgress aria-label="Loading member" />
      </Box>
    );
  }

  if (error || !member) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button component={RouterLink} to="/elected-officials">
          Back to elected officials
        </Button>
      </Box>
    );
  }

  const backTo = member.chamber === 'Senate' ? '/senators' : '/house-of-representatives';

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Button component={RouterLink} to={backTo} sx={{ mb: 2 }}>
        {member.chamber === 'Senate' ? 'Back to all senators' : 'Back to the House'}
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
            {seatLabel(member.chamber, member.state, member.district)}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
            <Chip label={member.party} />
            {member.serving_since && <Chip label={`In Congress since ${member.serving_since}`} variant="outlined" />}
            {!member.is_current && <Chip label="No longer serving" variant="outlined" />}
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
            <dt>Bills sponsored</dt>
            <dd>{member.sponsored_count.toLocaleString()}</dd>
          </>
        )}
        {member.cosponsored_count !== null && (
          <>
            <dt>Bills cosponsored</dt>
            <dd>{member.cosponsored_count.toLocaleString()}</dd>
          </>
        )}
        {member.phone && (
          <>
            <dt>DC office phone</dt>
            <dd>
              <Link href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}>{member.phone}</Link>
            </dd>
          </>
        )}
        {member.office && (
          <>
            <dt>DC office</dt>
            <dd>{member.office}</dd>
          </>
        )}
        {member.website && (
          <>
            <dt>Official website</dt>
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
        Recent bills they sponsored
      </Typography>
      {member.recent_bills.length === 0 ? (
        <Typography color="text.secondary">No recent bills found.</Typography>
      ) : (
        member.recent_bills.map((b) => (
          <LegislationCard
            key={b.id}
            bill={{
              id: b.id,
              bill_number: b.bill_number,
              congress: b.congress,
              title: b.title,
              chamber: member.chamber,
              status: b.status,
              introduced_date: b.introduced_date,
              update_date: null,
              latest_action: b.latest_action,
              latest_action_date: null,
            }}
          />
        ))
      )}
      {member.recent_bills.length > 0 && (
        <Typography variant="body2" color="text.secondary">
          Showing their 10 most recent bills.
        </Typography>
      )}
    </Box>
  );
};

export default MemberDetailPage;
