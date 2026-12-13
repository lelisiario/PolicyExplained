import { Box, Typography } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import GavelIcon from '@mui/icons-material/Gavel';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import HowToVoteOutlinedIcon from '@mui/icons-material/HowToVoteOutlined';
import FeatureCard from '../components/FeatureCard';
import { colors } from '../theme';
import FindRepresentatives from '../components/FindRepresentatives';

const SECTIONS = [
  { to: '/house-of-representatives', title: 'House of Representatives', text: '435 voting members, one for each district.', icon: <GroupsOutlinedIcon /> },
  { to: '/senators', title: 'Senators', text: 'Two senators for each state.', icon: <AccountBalanceIcon /> },
  { to: '/president', title: 'Office of the President', text: 'Leads the executive branch and signs or vetoes bills.', icon: <FlagOutlinedIcon /> },
  { to: '/vice-president', title: 'Office of the Vice President', text: 'Breaks ties in the Senate.', icon: <HowToVoteOutlinedIcon /> },
  { to: '/scotus', title: 'Supreme Court', text: 'Nine justices who decide if laws follow the Constitution.', icon: <GavelIcon /> },
];

function ElectedOfficials() {
  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Elected Officials
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Find who represents you in Washington, what they're working on, and how each office works.
      </Typography>
      <Box
        component="section"
        sx={{ mb: 4, p: { xs: 2.5, md: 4 }, borderRadius: 4, backgroundColor: colors.cream, border: `1px solid ${colors.creamBorder}` }}
      >
        <Typography variant="h5" component="h2" sx={{ color: colors.navy, mb: 2 }}>
          Find your representatives
        </Typography>
        <FindRepresentatives />
      </Box>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
        {SECTIONS.map((s) => (
          <FeatureCard key={s.to} to={s.to} title={s.title} text={s.text} icon={s.icon} linkText="Learn more" />
        ))}
      </Box>
    </Box>
  );
}

export default ElectedOfficials;
