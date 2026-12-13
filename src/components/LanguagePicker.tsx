import { useState, MouseEvent } from 'react';
import { Button, IconButton, ListItemText, Menu, MenuItem } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import CheckIcon from '@mui/icons-material/Check';
import { LANGUAGES, useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';

// The language menu in the header: a globe-style button that lists every
// language by its own name, so readers can find theirs.
const LanguagePicker = () => {
  const { lang, setLang, m } = useI18n();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const current = LANGUAGES.find((l) => l.code === lang);

  const open = (e: MouseEvent<HTMLElement>) => setAnchor(e.currentTarget);
  const choose = (code: string) => {
    setLang(code);
    setAnchor(null);
  };

  const buttonSx = { color: colors.goldLight, '&:hover': { backgroundColor: 'rgba(232, 184, 77, 0.12)' } };

  return (
    <>
      {/* Short label on wide screens, icon only on phones */}
      <Button
        onClick={open}
        startIcon={<TranslateIcon />}
        aria-label={m.language.choose}
        aria-haspopup="menu"
        sx={{ ...buttonSx, display: { xs: 'none', md: 'inline-flex' }, whiteSpace: 'nowrap', fontWeight: 600 }}
      >
        {current?.code === 'en' ? 'EN' : current?.code.split('-')[0].toUpperCase()}
      </Button>
      <IconButton
        onClick={open}
        aria-label={m.language.choose}
        aria-haspopup="menu"
        sx={{ ...buttonSx, display: { xs: 'inline-flex', md: 'none' } }}
      >
        <TranslateIcon />
      </IconButton>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {LANGUAGES.map((language) => (
          <MenuItem
            key={language.code}
            selected={language.code === lang}
            onClick={() => choose(language.code)}
            lang={language.code}
          >
            <ListItemText primary={language.name} secondary={language.name !== language.englishName ? language.englishName : undefined} />
            {language.code === lang && <CheckIcon fontSize="small" sx={{ ml: 2, color: colors.goldDark }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguagePicker;
