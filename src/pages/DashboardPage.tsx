import { useContext } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { TrackedContext } from '../context/TrackedContext';
import LegislationCard from '../components/LegislationCard';
import OfficialCard from '../components/OfficialCard';

function Dashboard() {
  const auth = useContext(AuthContext);
  const tracked = useContext(TrackedContext);
  const user = auth?.currentUser;

  if (!user || !tracked) {
    return (
      <Box sx={{ maxWidth: 640, mx: 'auto', p: { xs: 2, md: 3 }, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Your Dashboard
        </Typography>
        <Typography sx={{ mb: 3 }}>
          Sign in to keep a list of the bills and elected officials you want to follow.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/login" state={{ from: '/dashboard' }}>
          Sign in
        </Button>
      </Box>
    );
  }

  const { bills, members, loading } = tracked;

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Your Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Signed in as {user.displayName || user.email}
      </Typography>

      {loading && bills.length === 0 && members.length === 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress aria-label="Loading your tracked items" />
        </Box>
      )}

      <Typography variant="h5" component="h2" sx={{ mt: 2, mb: 2 }}>
        Bills you track ({bills.length})
      </Typography>
      {bills.length === 0 ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          You aren't tracking any bills yet. Open a bill from{' '}
          <RouterLink to="/legislation">Legislation</RouterLink> and choose Track.
        </Alert>
      ) : (
        bills.map((b) =>
          b.title ? (
            <LegislationCard
              key={b.id}
              bill={{
                id: b.id,
                bill_number: b.bill_number || b.id,
                congress: b.congress || 0,
                title: b.title,
                chamber: b.chamber || '',
                status: b.status || 'Introduced',
                introduced_date: b.introduced_date,
                update_date: b.update_date,
                latest_action: b.latest_action,
                latest_action_date: b.latest_action_date,
              }}
            />
          ) : (
            <Alert key={b.id} severity="warning" sx={{ mb: 2 }}>
              We couldn't load the details for bill {b.id}.{' '}
              <RouterLink to={`/legislation/${b.id}`}>Open it</RouterLink>
            </Alert>
          )
        )
      )}

      <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
        Officials you track ({members.length})
      </Typography>
      {members.length === 0 ? (
        <Alert severity="info">
          You aren't tracking any officials yet. Find yours under{' '}
          <RouterLink to="/elected-officials">Elected Officials</RouterLink> and choose Track.
        </Alert>
      ) : (
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
          {members.map((m) => (
            <OfficialCard
                key={m.id}
                official={{
                  id: m.id,
                  name: m.name || m.id,
                  state: m.state || '',
                  party: m.party || '',
                  chamber: m.chamber || '',
                  image_url: m.image_url,
                  district: m.district,
                }}
              />
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Dashboard;
