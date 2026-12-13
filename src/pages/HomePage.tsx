import { useContext, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import FeatureCard from '../components/FeatureCard';
import FindRepresentatives from '../components/FindRepresentatives';
import LegislationCard from '../components/LegislationCard';
import { AuthContext } from '../context/AuthContext';
import { fetchBills } from '../services/bills';
import { Bill } from '../types/Legislation';
import { colors } from '../theme';

const SECTIONS = [
  {
    title: 'Legislation',
    text: 'Search bills from the last three Congresses and see where each one stands.',
    to: '/legislation',
    icon: <DescriptionOutlinedIcon />,
    linkText: 'Browse bills',
  },
  {
    title: 'Elected Officials',
    text: 'Find your senators and representative, and see the bills they sponsor.',
    to: '/elected-officials',
    icon: <AccountBalanceIcon />,
    linkText: 'Meet your officials',
  },
  {
    title: 'How Congress Works',
    text: 'Plain-language guides to how a bill becomes law, the three branches, and common terms.',
    to: '/educational-resources',
    icon: <MenuBookOutlinedIcon />,
    linkText: 'Start learning',
  },
];

function Home() {
  const auth = useContext(AuthContext);
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchBills({ sort: 'updated' })
      .then((data) => {
        if (!cancelled) setBills((data.bills || []).slice(0, 3));
      })
      .catch(() => {
        if (!cancelled) setError("The newest bills couldn't load right now. Please try again in a few minutes.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Box sx={{ maxWidth: 1080, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Box
        component="section"
        sx={{
          textAlign: 'center',
          px: { xs: 2.5, md: 6 },
          py: { xs: 4, md: 7 },
          mb: { xs: 4, md: 6 },
          borderRadius: 4,
          backgroundColor: colors.cream,
          border: `1px solid ${colors.creamBorder}`,
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: colors.navy, lineHeight: 1.15, mb: 2 }}
        >
          Who represents you in Congress?
        </Typography>
        <Typography sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, color: 'text.secondary', maxWidth: 620, mx: 'auto', mb: 4, lineHeight: 1.6 }}>
          Enter your address to meet your representative and two senators, then follow the bills they're working on,
          in plain language from official Congress.gov data.
        </Typography>
        <FindRepresentatives hero />
      </Box>

      <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, mb: { xs: 5, md: 7 } }}>
        {SECTIONS.map((section) => (
          <FeatureCard key={section.to} {...section} />
        ))}
      </Box>

      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5" component="h2">
          Latest activity in Congress
        </Typography>
        <Button component={RouterLink} to="/legislation" endIcon={<ArrowForwardIcon />} sx={{ color: colors.goldDark }}>
          See all bills
        </Button>
      </Stack>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress aria-label="Loading the newest bills" />
        </Box>
      )}
      {error && <Alert severity="warning">{error}</Alert>}
      {!loading && !error && bills.length === 0 && (
        <Alert severity="info">No bills have loaded yet. Check back soon.</Alert>
      )}
      {bills.map((bill) => (
        <LegislationCard key={bill.id} bill={bill} />
      ))}

      {!auth?.currentUser && (
        <Box
          component="section"
          sx={{
            mt: { xs: 5, md: 7 },
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            textAlign: 'center',
            backgroundColor: colors.navy,
            color: '#FFFFFF',
          }}
        >
          <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
            Follow the bills you care about
          </Typography>
          <Typography sx={{ mb: 3, color: 'rgba(255, 255, 255, 0.82)' }}>
            Make a free account to track bills and officials on your own Dashboard.
          </Typography>
          <Button
            variant="contained"
            component={RouterLink}
            to="/login"
            size="large"
            sx={{ backgroundColor: colors.goldLight, color: colors.navy, px: 4, '&:hover': { backgroundColor: '#F0C764' } }}
          >
            Sign in or sign up
          </Button>
        </Box>
      )}
    </Box>
  );
}

export default Home;
