import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import FindRepresentatives from '../components/FindRepresentatives';

const SECTIONS = [
  { to: '/house-of-representatives', title: 'House of Representatives', text: '435 voting members, one for each district.' },
  { to: '/senators', title: 'Senators', text: 'Two senators for each state.' },
  { to: '/president', title: 'Office of the President', text: 'Leads the executive branch and signs or vetoes bills.' },
  { to: '/vice-president', title: 'Office of the Vice President', text: 'Breaks ties in the Senate.' },
  { to: '/scotus', title: 'Supreme Court', text: 'Nine justices who decide if laws follow the Constitution.' },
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
      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Find your representatives
          </Typography>
          <FindRepresentatives />
        </CardContent>
      </Card>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
        {SECTIONS.map((s) => (
          <Card key={s.to} variant="outlined">
            <CardActionArea component={RouterLink} to={s.to} sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" component="h2">
                  {s.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {s.text}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default ElectedOfficials;
