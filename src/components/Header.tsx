import { FormEvent, useContext, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, IconButton, TextField, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SearchIcon from '@mui/icons-material/Search';
import { AuthContext } from '../context/AuthContext';
import { colors } from '../theme';
import { useI18n } from '../i18n/I18nContext';
import LanguagePicker from './LanguagePicker';

const outlineOnNavy = {
  color: '#FFFFFF',
  borderColor: 'rgba(255, 255, 255, 0.45)',
  whiteSpace: 'nowrap',
  '&:hover': { borderColor: colors.goldLight, backgroundColor: 'rgba(232, 184, 77, 0.12)' },
};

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
  const { m } = useI18n();
  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down('sm'));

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
    <AppBar position="fixed" elevation={0} sx={{ backgroundColor: colors.navy, borderBottom: '1px solid rgba(232, 184, 77, 0.25)' }}>
      <Toolbar sx={{ gap: { xs: 1.25, sm: 2 }, height: 64, px: { xs: 1.5, sm: 3 } }}>
        {/* The menu button opens the side menu on every screen size. */}
        <IconButton
          edge="start"
          aria-label={m.header.openMenu}
          onClick={handleDrawerToggle}
          sx={{ color: colors.goldLight, '&:hover': { backgroundColor: 'rgba(232, 184, 77, 0.12)' } }}
        >
          <MenuIcon />
        </IconButton>

        <Box
          component={RouterLink}
          to="/"
          aria-label={m.header.homeLabel}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.25, ml: 0.5, color: '#FFFFFF', textDecoration: 'none' }}
        >
          <AccountBalanceIcon sx={{ color: colors.goldLight }} />
          <Typography
            component="span"
            sx={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.01em', whiteSpace: 'nowrap', display: { xs: 'none', sm: 'inline' } }}
          >
            Policy Explained
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: { xs: '0 1 150px', sm: '0 0 auto' } }}
        >
          <TextField
            variant="outlined"
            size="small"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={isPhone ? m.header.searchShort : m.header.searchPlaceholder}
            inputProps={{ 'aria-label': m.header.searchLabel }}
            sx={{
              width: { xs: '100%', sm: 220 },
              '& .MuiOutlinedInput-root': { borderRadius: 999, backgroundColor: '#FFFFFF' },
            }}
          />
          <IconButton
            type="submit"
            aria-label={m.common.search}
            sx={{ ml: 0.5, color: colors.goldLight, display: { xs: 'none', md: 'inline-flex' } }}
          >
            <SearchIcon />
          </IconButton>
        </Box>

        <LanguagePicker />

        {user ? (
          <>
            <Button
              variant="contained"
              component={RouterLink}
              to="/dashboard"
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                backgroundColor: colors.goldLight,
                color: colors.navy,
                whiteSpace: 'nowrap',
                '&:hover': { backgroundColor: '#F0C764' },
              }}
            >
              {m.common.dashboard}
            </Button>
            <Button variant="outlined" onClick={handleLogout} sx={outlineOnNavy}>
              {m.common.signOut}
            </Button>
          </>
        ) : (
          <Button
            variant="outlined"
            component={RouterLink}
            to="/login"
            state={{ from: location.pathname }}
            sx={outlineOnNavy}
          >
            {m.common.signIn}
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
