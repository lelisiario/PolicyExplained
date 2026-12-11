import { FormEvent, useContext, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, IconButton, TextField, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { AuthContext } from '../context/AuthContext';

interface HeaderProps {
  handleDrawerToggle: () => void;
}

// One place to sign in: the header links to /login, and shows Dashboard and
// Sign out once someone is signed in.
const Header = ({ handleDrawerToggle }: HeaderProps) => {
  const [searchText, setSearchText] = useState('');
  const auth = useContext(AuthContext);
  const user = auth?.currentUser ?? null;
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchText.trim();
    if (query) navigate(`/legislation?search=${encodeURIComponent(query)}`);
  };

  const handleLogout = async () => {
    try {
      await auth?.logout();
      navigate('/');
    } catch (error) {
      console.error('Sign-out error:', error);
    }
  };

  return (
    <AppBar position="fixed" style={{ backgroundColor: '#003049' }}>
      <Toolbar sx={{ gap: 1, height: 64 }}>
        <IconButton edge="start" color="inherit" aria-label="Open menu" onClick={handleDrawerToggle}>
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: '#FFFFFF', textDecoration: 'none', whiteSpace: 'nowrap', display: { xs: 'none', sm: 'block' } }}
        >
          Policy Explained
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            variant="outlined"
            size="small"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search bills..."
            inputProps={{ 'aria-label': 'Search bills' }}
            sx={{ backgroundColor: '#fff', borderRadius: '5px', width: { xs: 140, sm: 220 } }}
          />
          <Button type="submit" variant="contained" sx={{ ml: 1, display: { xs: 'none', md: 'inline-flex' } }}>
            Search
          </Button>
        </Box>

        {user ? (
          <>
            <Button color="inherit" component={RouterLink} to="/dashboard" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              Dashboard
            </Button>
            <Button variant="outlined" color="inherit" onClick={handleLogout} sx={{ whiteSpace: 'nowrap' }}>
              Sign out
            </Button>
          </>
        ) : (
          <Button
            variant="outlined"
            color="inherit"
            component={RouterLink}
            to="/login"
            state={{ from: location.pathname }}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Sign in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
