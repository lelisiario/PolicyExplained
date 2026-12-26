import { useState } from 'react';
import { Link } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { colors } from '../theme';
import { useI18n } from '../i18n/I18nContext';
import LanguagePicker from './LanguagePicker';

// 1. FIX: Define the required types for the component's props
interface SidebarProps {
  isOpen: boolean;
  handleDrawerToggle: () => void;
}

const Sidebar = ({ isOpen, handleDrawerToggle }: SidebarProps) => {
  const [openOfficials, setOpenOfficials] = useState(false);
  const { m } = useI18n();

  const handleOfficialsClick = () => {
    setOpenOfficials(!openOfficials);
  };

  return (
    <Drawer
      variant="temporary"
      open={isOpen}
      onClose={handleDrawerToggle}
      sx={{
        '& .MuiDrawer-paper': {
          backgroundColor: colors.navy,
          color: '#FFFFFF',
          width: '260px',
          top: '64px',
          height: 'calc(100% - 64px)',
          borderRight: '1px solid rgba(232, 184, 77, 0.25)',
          py: 1,
        },
        '& .MuiListItem-root': {
          color: 'rgba(255, 255, 255, 0.9)',
          borderRadius: 2,
          mx: 1,
          width: 'auto',
          '&:hover': { backgroundColor: 'rgba(232, 184, 77, 0.14)', color: colors.goldLight },
        },
        '& .MuiListItemText-primary': { fontWeight: 600 },
        '& .MuiCollapse-root .MuiListItemText-primary': { fontWeight: 500, fontSize: '0.95rem' },
        '& .MuiSvgIcon-root': { color: colors.goldLight },
      }}
    >
      {/* Clicking any link closes the menu */}
      <List onClick={(e) => { if ((e.target as HTMLElement).closest('a')) handleDrawerToggle(); }}>
        <ListItem component={Link} to="/">
          <ListItemText primary={m.nav.home} />
        </ListItem>
        {/* <ListItem button component={Link} to="/login">
          <ListItemText primary="Log In / Register" />
        </ListItem> */}
        <ListItem component={Link} to="/dashboard">
          <ListItemText primary={m.nav.dashboard} />
        </ListItem>
        <ListItem component={Link} to="/legislation">
          <ListItemText primary={m.nav.legislation} />
        </ListItem>

        <ListItem component={Link} to="/issues">
          <ListItemText primary={m.nav.issues} />
        </ListItem>

        {/* 2. FIX: Added component="li" to satisfy MUI/TypeScript requirements for the clickable List Item */}
        <ListItem component="li" onClick={handleOfficialsClick} sx={{ cursor: 'pointer' }}>
          <ListItemText primary={m.nav.electedOfficials} />
          {openOfficials ? <ExpandLess /> : <ExpandMore />}
        </ListItem>

        <Collapse in={openOfficials} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 2 }}>
            <ListItem component={Link} to="/elected-officials">
              <ListItemText primary={m.nav.allOfficials} />
            </ListItem>
            <ListItem component={Link} to="/house-of-representatives">
              <ListItemText primary={m.nav.house} />
            </ListItem>
            <ListItem component={Link} to="/senators">
              <ListItemText primary={m.nav.senators} />
            </ListItem>
            <ListItem component={Link} to="/president">
              <ListItemText primary={m.nav.president} />
            </ListItem>
            <ListItem component={Link} to="/vice-president">
              <ListItemText primary={m.nav.vicePresident} />
            </ListItem>
            <ListItem component={Link} to="/scotus">
              <ListItemText primary={m.nav.scotus} />
            </ListItem>
          </List>
        </Collapse>
        <ListItem component={Link} to="/news">
          <ListItemText primary={m.nav.news} />
        </ListItem>
        <ListItem component={Link} to="/educational-resources">
          <ListItemText primary={m.nav.educationalResources} />
        </ListItem>
        <ListItem component={Link} to="/interactive-map">
          <ListItemText primary={m.nav.interactiveMap} />
        </ListItem>
        <ListItem component={Link} to="/about">
          <ListItemText primary={m.nav.about} />
        </ListItem>

        {/* A second place to change the language, handy on phones */}
        <Divider sx={{ my: 1, mx: 2, borderColor: 'rgba(232, 184, 77, 0.25)' }} />
        <LanguagePicker variant="menuRow" />
      </List>
    </Drawer>
  );
};

export default Sidebar;