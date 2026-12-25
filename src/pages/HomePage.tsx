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
import { useI18n } from '../i18n/I18nContext';
import { useTranslatedBills } from '../i18n/useTranslatedBills';
import { oldestKeptYear } from '../services/congress';

const SECTIONS = [
  { key: 'legislation' as const, to: '/legislation', icon: <DescriptionOutlinedIcon /> },
  { key: 'officials' as const, to: '/elected-officials', icon: <AccountBalanceIcon /> },
  { key: 'learn' as const, to: '/educational-resources', icon: <MenuBookOutlinedIcon /> },
];

function Home() {
  const auth = useContext(AuthContext);
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { m } = useI18n();
  const shownBills = useTranslatedBills(bills);

  useEffect(() => {
    let cancelled = false;
    fetchBills({ sort: 'updated' })
      .then((data) => {
        if (!cancelled) setBills((data.bills || []).slice(0, 3));
      })
      .catch(() => {
        if (!cancelled) setError(true);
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
        <Typography component="p" sx={{ fontWeight: 700, fontSize: { xs: '0.95rem', md: '1.05rem' }, color: colors.goldDark, mb: 1.5 }}>
          {m.about.mission}
        </Typography>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: colors.navy, lineHeight: 1.15, mb: 2 }}
        >
          {m.home.heroTitle}
        </Typography>
        <Typography sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, color: 'text.secondary', maxWidth: 620, mx: 'auto', mb: 4, lineHeight: 1.6 }}>
          {m.home.heroText}
        </Typography>
        <FindRepresentatives hero />
      </Box>

      <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, mb: { xs: 5, md: 7 } }}>
        {SECTIONS.map((section) => (
          <FeatureCard
            key={section.to}
            to={section.to}
            icon={section.icon}
            title={m.home.sections[section.key].title}
            text={m.home.sections[section.key].text.replace('{year}', String(oldestKeptYear()))}
            linkText={m.home.sections[section.key].link}
          />
        ))}
      </Box>

      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5" component="h2">
          {m.home.latestTitle}
        </Typography>
        <Button component={RouterLink} to="/legislation" endIcon={<ArrowForwardIcon className="pe-flip-rtl" />} sx={{ color: colors.goldDark }}>
          {m.home.seeAll}
        </Button>
      </Stack>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress aria-label={m.home.loadingLatest} />
        </Box>
      )}
      {error && <Alert severity="warning">{m.home.latestError}</Alert>}
      {!loading && !error && bills.length === 0 && (
        <Alert severity="info">{m.home.noBills}</Alert>
      )}
      {shownBills.map((bill) => (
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
            {m.home.followTitle}
          </Typography>
          <Typography sx={{ mb: 3, color: 'rgba(255, 255, 255, 0.82)' }}>
            {m.home.followText}
          </Typography>
          <Button
            variant="contained"
            component={RouterLink}
            to="/login"
            size="large"
            sx={{ backgroundColor: colors.goldLight, color: colors.navy, px: 4, '&:hover': { backgroundColor: '#F0C764' } }}
          >
            {m.home.followButton}
          </Button>
        </Box>
      )}
    </Box>
  );
}

export default Home;
