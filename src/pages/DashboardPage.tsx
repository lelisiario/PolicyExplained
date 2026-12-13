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
import { useI18n } from '../i18n/I18nContext';
import { useTranslatedBills } from '../i18n/useTranslatedBills';
import { Bill } from '../types/Legislation';

function Dashboard() {
  const auth = useContext(AuthContext);
  const tracked = useContext(TrackedContext);
  const user = auth?.currentUser;
  const [district, setDistrict] = useState<SavedDistrict | null>(null);
  const [districtError, setDistrictError] = useState('');
  const [changing, setChanging] = useState(false);
  const { m } = useI18n();
  // Tracked bills that loaded, shaped for the bill cards.
  const trackedBills: Bill[] = (tracked?.bills || [])
    .filter((b) => b.title)
    .map((b) => ({
      id: b.id,
      bill_number: b.bill_number || b.id,
      congress: b.congress || 0,
      title: b.title || '',
      chamber: b.chamber || '',
      status: b.status || 'Introduced',
      introduced_date: b.introduced_date,
      update_date: b.update_date,
      latest_action: b.latest_action,
      latest_action_date: b.latest_action_date,
    }));
  const shownBills = useTranslatedBills(trackedBills);

  const loadDistrict = useCallback(async () => {
    if (!user) return;
    try {
      setDistrictError('');
      setDistrict(await fetchMyDistrict(user));
      setChanging(false);
    } catch {
      setDistrictError(m.dashboard.districtLoadError);
    }
  }, [user, m]);

  useEffect(() => {
    loadDistrict();
  }, [loadDistrict]);

  const handleRemove = async () => {
    if (!user) return;
    try {
      await removeMyDistrict(user);
      setDistrict({ saved: false, members: [] });
    } catch {
      setDistrictError(m.dashboard.removeError);
    }
  };

  if (!user || !tracked) {
    return (
      <Box sx={{ maxWidth: 640, mx: 'auto', p: { xs: 2, md: 3 }, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {m.dashboard.title}
        </Typography>
        <Typography sx={{ mb: 3 }}>
          {m.dashboard.signedOutText}
        </Typography>
        <Button variant="contained" component={RouterLink} to="/login" state={{ from: '/dashboard' }}>
          {m.common.signIn}
        </Button>
      </Box>
    );
  }

  const { bills, members, loading } = tracked;

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {m.dashboard.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {m.dashboard.signedInAs(user.displayName || user.email || '')}
      </Typography>

      {loading && bills.length === 0 && members.length === 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress aria-label={m.dashboard.loadingTracked} />
        </Box>
      )}

      <Typography variant="h5" component="h2" sx={{ mt: 2, mb: 2 }}>
        {m.dashboard.myReps}
      </Typography>
      {districtError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {districtError}
        </Alert>
      )}
      {district?.saved && district.state && !changing ? (
        <Box sx={{ mb: 4 }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {districtLabel(district.state, district.district, m)}
          </Typography>
          <RepresentativeList members={district.members} />
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button variant="outlined" onClick={() => setChanging(true)}>
              {m.dashboard.changeAddress}
            </Button>
            <Button color="inherit" onClick={handleRemove}>
              {m.dashboard.remove}
            </Button>
          </Box>
        </Box>
      ) : (
        district && (
          <Box sx={{ mb: 4 }}>
            <Typography sx={{ mb: 2 }}>
              {m.dashboard.enterAddress}
            </Typography>
            <FindRepresentatives onSaved={loadDistrict} />
            {changing && (
              <Button sx={{ mt: 1 }} onClick={() => setChanging(false)}>
                {m.common.cancel}
              </Button>
            )}
          </Box>
        )
      )}

      <Typography variant="h5" component="h2" sx={{ mt: 2, mb: 2 }}>
        {m.dashboard.billsTracked(bills.length)}
      </Typography>
      {bills.length === 0 ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          {m.dashboard.noBills(<RouterLink to="/legislation">{m.nav.legislation}</RouterLink>)}
        </Alert>
      ) : (
        <>
          {shownBills.map((b) => (
            <LegislationCard key={b.id} bill={b} />
          ))}
          {bills
            .filter((b) => !b.title)
            .map((b) => (
              <Alert key={b.id} severity="warning" sx={{ mb: 2 }}>
                {m.dashboard.billLoadError(b.id)}{' '}
                <RouterLink to={`/legislation/${b.id}`}>{m.dashboard.openIt}</RouterLink>
              </Alert>
            ))}
        </>
      )}

      <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
        {m.dashboard.officialsTracked(members.length)}
      </Typography>
      {members.length === 0 ? (
        <Alert severity="info">
          {m.dashboard.noOfficials(<RouterLink to="/elected-officials">{m.nav.electedOfficials}</RouterLink>)}
        </Alert>
      ) : (
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
          {members.map((o) => (
            <OfficialCard
                key={o.id}
                official={{
                  id: o.id,
                  name: o.name || o.id,
                  state: o.state || '',
                  party: o.party || '',
                  chamber: o.chamber || '',
                  image_url: o.image_url,
                  district: o.district,
                }}
              />
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Dashboard;
