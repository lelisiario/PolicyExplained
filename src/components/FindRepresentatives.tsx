import { FormEvent, useContext, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, TextField, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { colors } from '../theme';
import RepresentativeList from './RepresentativeList';
import { DistrictResult, districtLabel, findRepresentatives, saveMyDistrict } from '../services/representatives';

interface FindRepresentativesProps {
  // Called after a signed-in user saves their district (the Dashboard uses this).
  onSaved?: () => void;
  // Centered and larger on the home page.
  hero?: boolean;
}

// A ZIP code alone can't name one House district, because many ZIP codes cross district lines.
const ZIP_ONLY = /^\d{5}(-\d{4})?$/;

const FindRepresentatives = ({ onSaved, hero = false }: FindRepresentativesProps) => {
  const auth = useContext(AuthContext);
  const user = auth?.currentUser ?? null;
  const [address, setAddress] = useState('');
  const [result, setResult] = useState<DistrictResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [zipHint, setZipHint] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [saveError, setSaveError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = address.trim();
    if (!query) return;
    if (ZIP_ONLY.test(query)) {
      setResult(null);
      setError('');
      setZipHint(true);
      return;
    }
    setZipHint(false);
    setLoading(true);
    setError('');
    setResult(null);
    setSaveState('idle');
    setSaveError('');
    try {
      setResult(await findRepresentatives(query));
    } catch (err: any) {
      setError(err.message || "That search didn't work. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user || !result) return;
    setSaveState('saving');
    setSaveError('');
    try {
      await saveMyDistrict(user, result.state, result.district);
      setSaveState('saved');
      onSaved?.();
    } catch (err: any) {
      setSaveState('idle');
      setSaveError(err.message || "That didn't save. Please try again.");
    }
  };

  return (
    <Box>
      {/* On wider screens the box and button sit together in one rounded bar. */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={(theme) => ({
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          maxWidth: 720,
          mx: hero ? 'auto' : 0,
          [theme.breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0.5,
            p: 0.75,
            pl: 1,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `1px solid ${colors.creamBorder}`,
            boxShadow: '0 1px 3px rgba(28, 25, 23, 0.06)',
            '&:focus-within': { borderColor: colors.gold, boxShadow: `0 0 0 3px ${colors.goldTint}` },
            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
          },
        })}
      >
        <TextField
          fullWidth
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Your home address, like 123 Main St, Sacramento, CA"
          inputProps={{ 'aria-label': 'Your home address', autoComplete: 'street-address', maxLength: 200 }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 999 } }}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          sx={{ whiteSpace: 'nowrap', flexShrink: 0, px: 3, py: 1.25, '&:hover': { backgroundColor: colors.navyHover } }}
        >
          Find my representatives
        </Button>
      </Box>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1.5, maxWidth: 640, mx: hero ? 'auto' : 0, textAlign: hero ? 'center' : 'left' }}
      >
        Enter your full street address, city and state. We send it to the U.S. Census Bureau only to find your
        district, and we don't keep it.
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
          <CircularProgress aria-label="Looking up your district" />
        </Box>
      )}
      {zipHint && (
        <Alert severity="info" sx={{ mt: 2, textAlign: 'left' }}>
          A ZIP code alone isn't enough, because many ZIP codes are split between more than one district. Please add
          your street address, city and state, like 123 Main St, Vacaville, CA.
        </Alert>
      )}
      {error && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {result && (
        <Box sx={{ mt: 3, textAlign: 'left' }} aria-live="polite">
          <Typography variant="h6" component="h2" gutterBottom>
            Your representatives for {districtLabel(result.state, result.district)}
          </Typography>
          {result.members.length === 0 ? (
            <Alert severity="info">
              We found your district but don't have its members loaded yet. Please check back soon.
            </Alert>
          ) : (
            <RepresentativeList members={result.members} />
          )}

          <Box sx={{ mt: 2 }}>
            {user ? (
              saveState === 'saved' ? (
                <Alert severity="success">
                  Saved. Your representatives now show on your{' '}
                  <RouterLink to="/dashboard">Dashboard</RouterLink>.
                </Alert>
              ) : (
                <>
                  <Button variant="outlined" onClick={handleSave} disabled={saveState === 'saving'}>
                    Save to my Dashboard
                  </Button>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    This saves your state and district, not your street address.
                  </Typography>
                </>
              )
            ) : (
              <Typography variant="body2" color="text.secondary">
                <RouterLink to="/login">Sign in</RouterLink> to save your representatives to your Dashboard.
              </Typography>
            )}
            {saveError && (
              <Alert severity="error" sx={{ mt: 1 }}>
                {saveError}
              </Alert>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default FindRepresentatives;
