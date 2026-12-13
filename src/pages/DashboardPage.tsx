import { useCallback, useContext, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { TrackedContext } from '../context/TrackedContext';
import LegislationCard from '../components/LegislationCard';
import OfficialCard from '../components/OfficialCard';
import FindRepresentatives from '../components/FindRepresentatives';
import RepresentativeList from '../components/RepresentativeList';
import { SavedDistrict, districtLabel, fetchMyDistrict, removeMyDistrict } from '../services/representatives';

function Dashboard() {
  const auth = useContext(AuthContext);
  const tracked = useContext(TrackedContext);
  const user = auth?.currentUser;
  const [district, setDistrict] = useState<SavedDistrict | null>(null);
  const [districtError, setDistrictError] = useState('');
  const [changing, setChanging] = useState(false);

  const loadDistrict = useCallback(async () => {
    if (!user) return;
    try {
      setDistrictError('');
      setDistrict(await fetchMyDistrict(user));
      setChanging(false);
    } catch {
      setDistrictError("Your saved representatives couldn't load. Please refresh the page.");
    }
  }, [user]);

  useEffect(() => {
    loadDistrict();
  }, [loadDistrict]);

  const handleRemove = async () => {
    if (!user) return;
    try {
      await removeMyDistrict(user);
      setDistrict({ saved: false, members: [] });
    } catch {
      setDistrictError("That didn't remove. Please try again.");
    }
  };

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
        My representatives
      </Typography>
      {districtError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {districtError}
        </Alert>
      )}
      {district?.saved && district.state && !changing ? (
        <Box sx={{ mb: 4 }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {districtLabel(district.state, district.district)}
          </Typography>
          <RepresentativeList members={district.members} />
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button variant="outlined" onClick={() => setChanging(true)}>
              Change address
            </Button>
            <Button color="inherit" onClick={handleRemove}>
              Remove
            </Button>
          </Box>
        </Box>
      ) : (
        district && (
          <Box sx={{ mb: 4 }}>
            <Typography sx={{ mb: 2 }}>
              Enter your address, then choose Save to keep your representatives here.
            </Typography>
            <FindRepresentatives onSaved={loadDistrict} />
            {changing && (
              <Button sx={{ mt: 1 }} onClick={() => setChanging(false)}>
                Cancel
              </Button>
            )}
          </Box>
        )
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
