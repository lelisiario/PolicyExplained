import { FormEvent, useContext, useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Card, CardActionArea, CardContent, CircularProgress, Stack, TextField, Typography } from '@mui/material';
import FindRepresentatives from '../components/FindRepresentatives';
import LegislationCard from '../components/LegislationCard';
import { AuthContext } from '../context/AuthContext';
import { fetchBills } from '../services/bills';
import { Bill } from '../types/Legislation';

const SECTIONS = [
  {
    title: 'Legislation',
    text: 'Search bills from the last three Congresses and see where each one stands.',
    to: '/legislation',
  },
  {
    title: 'Elected Officials',
    text: 'Find your senators and representative, and see the bills they sponsor.',
    to: '/elected-officials',
  },
  {
    title: 'How Congress Works',
    text: 'Plain-language guides to how a bill becomes law, the three branches, and common terms.',
    to: '/educational-resources',
  },
];

function Home() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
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

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = search.trim();
    navigate(query ? `/legislation?search=${encodeURIComponent(query)}` : '/legislation');
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Box sx={{ textAlign: 'center', py: { xs: 3, md: 5 } }}>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 'bold', mb: 2 }}>
          Who represents you in Congress?
        </Typography>
        <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, color: 'text.secondary', maxWidth: 640, mx: 'auto', mb: 3 }}>
          Enter your address to meet your representative and two senators, then follow the bills they're working on,
          in plain language from official Congress.gov data.
        </Typography>
        <FindRepresentatives hero />
      </Box>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, mb: 5 }}>
        {SECTIONS.map((section) => (
          <Card key={section.to} variant="outlined">
            <CardActionArea component={RouterLink} to={section.to} sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" component="h2" gutterBottom>
                  {section.title}
                </Typography>
                <Typography color="text.secondary">{section.text}</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>

      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 2, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5" component="h2">
          Latest activity in Congress
        </Typography>
        <Button component={RouterLink} to="/legislation">
          See all bills
        </Button>
      </Stack>

      <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', gap: 1, mb: 2, maxWidth: 560 }}>
        <TextField
          fullWidth
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search bills by topic or number, like 'housing' or 'HR 1'"
          inputProps={{ 'aria-label': 'Search bills' }}
          sx={{ backgroundColor: '#fff' }}
        />
        <Button type="submit" variant="outlined">
          Search
        </Button>
      </Box>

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
        <Card variant="outlined" sx={{ mt: 4, backgroundColor: '#FFF8E5' }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6" component="h2" gutterBottom>
              Follow the bills you care about
            </Typography>
            <Typography sx={{ mb: 2 }}>
              Make a free account to track bills and officials on your own Dashboard.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/login">
              Sign in or sign up
            </Button>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default Home;
