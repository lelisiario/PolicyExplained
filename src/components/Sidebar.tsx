import { useState } from 'react';
import { Link } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { colors } from '../theme';

// 1. FIX: Define the required types for the component's props
interface SidebarProps {
  isOpen: boolean;
  handleDrawerToggle: () => void;
}

const Sidebar = ({ isOpen, handleDrawerToggle }: SidebarProps) => {
  const [openOfficials, setOpenOfficials] = useState(false);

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
          <ListItemText primary="Home" />
        </ListItem>
        {/* <ListItem button component={Link} to="/login">
          <ListItemText primary="Log In / Register" />
        </ListItem> */}
        <ListItem component={Link} to="/dashboard">
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem component={Link} to="/legislation">
          <ListItemText primary="Legislation" />
        </ListItem>

        {/* 2. FIX: Added component="li" to satisfy MUI/TypeScript requirements for the clickable List Item */}
        <ListItem component="li" onClick={handleOfficialsClick} sx={{ cursor: 'pointer' }}>
          <ListItemText primary="Elected Officials" />
          {openOfficials ? <ExpandLess /> : <ExpandMore />}
        </ListItem>

        <Collapse in={openOfficials} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 2 }}>
            <ListItem component={Link} to="/elected-officials">
              <ListItemText primary="All officials" />
            </ListItem>
            <ListItem component={Link} to="/house-of-representatives">
              <ListItemText primary="House of Representatives" />
            </ListItem>
            <ListItem component={Link} to="/senators">
              <ListItemText primary="Senators" />
            </ListItem>
            <ListItem component={Link} to="/president">
              <ListItemText primary="President" />
            </ListItem>
            <ListItem component={Link} to="/vice-president">
              <ListItemText primary="Vice President" />
            </ListItem>
            <ListItem component={Link} to="/scotus">
              <ListItemText primary="SCOTUS" />
            </ListItem>
          </List>
        </Collapse>
        <ListItem component={Link} to="/educational-resources">
          <ListItemText primary="Educational Resources" />
        </ListItem>
        <ListItem component={Link} to="/interactive-map">
          <ListItemText primary="Interactive Map" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;