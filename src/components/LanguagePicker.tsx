import { useState, MouseEvent } from 'react';
import { Button, ListItem, ListItemIcon, ListItemText, Menu, MenuItem } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import CheckIcon from '@mui/icons-material/Check';
import { LANGUAGES, useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';

// The language menu: a header button (translate icon plus a short code like
// TL or 简) or a row in the side menu. Both open the same list, which shows
// every language by its own name so readers can find theirs.
interface LanguagePickerProps {
  variant?: 'header' | 'menuRow';
}

const LanguagePicker = ({ variant = 'header' }: LanguagePickerProps) => {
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
      {variant === 'header' ? (
        <Button
          onClick={open}
          startIcon={<TranslateIcon />}
          aria-label={m.language.choose}
          aria-haspopup="menu"
          sx={{
            ...buttonSx,
            minWidth: 0,
            px: { xs: 1, md: 1.25 },
            whiteSpace: 'nowrap',
            fontWeight: 600,
            '& .MuiButton-startIcon': { mr: 0.75 },
          }}
        >
          {current?.short || current?.code.split('-')[0].toUpperCase()}
        </Button>
      ) : (
        <ListItem
          component="li"
          onClick={open}
          aria-haspopup="menu"
          aria-label={m.language.choose}
          sx={{ cursor: 'pointer' }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <TranslateIcon />
          </ListItemIcon>
          <ListItemText primary={m.language.label} secondary={current?.name} secondaryTypographyProps={{ sx: { color: 'rgba(255, 255, 255, 0.7)' }, lang: current?.code }} />
        </ListItem>
      )}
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
