import { Box, Typography } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import GavelIcon from '@mui/icons-material/Gavel';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import HowToVoteOutlinedIcon from '@mui/icons-material/HowToVoteOutlined';
import FeatureCard from '../components/FeatureCard';
import { colors } from '../theme';
import FindRepresentatives from '../components/FindRepresentatives';
import { useI18n } from '../i18n/I18nContext';

const SECTIONS = [
  { to: '/house-of-representatives', key: 'house' as const, icon: <GroupsOutlinedIcon /> },
  { to: '/senators', key: 'senate' as const, icon: <AccountBalanceIcon /> },
  { to: '/president', key: 'president' as const, icon: <FlagOutlinedIcon /> },
  { to: '/vice-president', key: 'vicePresident' as const, icon: <HowToVoteOutlinedIcon /> },
  { to: '/scotus', key: 'scotus' as const, icon: <GavelIcon /> },
];

function ElectedOfficials() {
  const { m } = useI18n();
  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {m.officials.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {m.officials.intro}
      </Typography>
      <Box
        component="section"
        sx={{ mb: 4, p: { xs: 2.5, md: 4 }, borderRadius: 4, backgroundColor: colors.cream, border: `1px solid ${colors.creamBorder}` }}
      >
        <Typography variant="h5" component="h2" sx={{ color: colors.navy, mb: 2 }}>
          {m.officials.findTitle}
        </Typography>
        <FindRepresentatives />
      </Box>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
        {SECTIONS.map((s) => (
          <FeatureCard
            key={s.to}
            to={s.to}
            title={m.officials.sections[s.key].title}
            text={m.officials.sections[s.key].text}
            icon={s.icon}
            linkText={m.officials.learnMore}
          />
        ))}
      </Box>
    </Box>
  );
}

export default ElectedOfficials;
