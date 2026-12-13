import { createTheme } from '@mui/material/styles';

// Site palette: deep navy and gold with warm neutral grays.
// No party blue or party red anywhere, including errors and warnings.
export const colors = {
  navy: '#0B1F3A',
  navyHover: '#162E52',
  gold: '#BA7517', // accents, icons, borders
  goldDark: '#854F0B', // link text on white (6.7:1 contrast)
  goldLight: '#E8B84D', // gold on the navy header and footer
  goldTint: '#FBEFD9',
  cream: '#FBF6EA',
  creamBorder: '#EADFC4',
  page: '#F8F7F4',
  border: '#E7E5E4',
  text: '#1C1917',
  textMuted: '#57534E',
  chip: '#F1F0EC',
};

// The thin left edge and tag on each bill card. Neutral grays for the early stages,
// gold once a bill reaches the President, navy once it's law.
export const STATUS_STYLES: Record<string, { edge: string; bg: string; fg: string }> = {
  Introduced: { edge: '#C9C6C0', bg: colors.chip, fg: '#44403C' },
  'In Committee': { edge: '#A8A29E', bg: colors.chip, fg: '#44403C' },
  'Passed House': { edge: '#78716C', bg: '#E7E5E4', fg: '#292524' },
  'Passed Senate': { edge: '#78716C', bg: '#E7E5E4', fg: '#292524' },
  'Sent to President': { edge: colors.gold, bg: colors.goldTint, fg: colors.goldDark },
  'Became Law': { edge: colors.navy, bg: colors.navy, fg: '#FFFFFF' },
  Vetoed: { edge: '#5C3D1E', bg: '#EFE6DC', fg: '#5C3D1E' },
};

export const statusStyle = (status: string) => STATUS_STYLES[status] || STATUS_STYLES.Introduced;

const theme = createTheme({
  palette: {
    primary: { main: colors.navy, dark: '#06142A', light: '#1E3A63', contrastText: '#FFFFFF' },
    secondary: { main: colors.gold, dark: colors.goldDark, light: colors.goldLight, contrastText: colors.navy },
    // Warnings and errors use amber and brown, never red.
    error: { main: '#8A4B08', light: '#C98A2E', dark: '#5C3205', contrastText: '#FFFFFF' },
    warning: { main: '#B7791F', light: '#E0B060', dark: '#7A4F0E', contrastText: '#FFFFFF' },
    // Info and success stay neutral.
    info: { main: '#57534E', light: '#A8A29E', dark: '#292524', contrastText: '#FFFFFF' },
    success: { main: '#4D5B2A', light: '#94A05E', dark: '#323B1A', contrastText: '#FFFFFF' },
    background: { default: colors.page, paper: '#FFFFFF' },
    text: { primary: colors.text, secondary: colors.textMuted },
    divider: colors.border,
  },
  shape: { borderRadius: 10 },
  typography: {
    // Set in index.css, where Chinese (and later other scripts) add their own fonts.
    fontFamily: 'var(--pe-font)',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 800, letterSpacing: '-0.02em' },
    h4: { fontWeight: 750, letterSpacing: '-0.015em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999 } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          borderColor: colors.border,
          transition: 'box-shadow 150ms ease, transform 150ms ease, border-color 150ms ease',
        },
      },
    },
    MuiPaper: {
      styleOverrides: { outlined: { borderColor: colors.border }, rounded: { borderRadius: 14 } },
    },
    MuiCardActionArea: {
      styleOverrides: { focusHighlight: { backgroundColor: colors.gold } },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
        filled: { backgroundColor: colors.chip, color: '#44403C' },
        outlined: { borderColor: '#D6D3D1', color: '#44403C' },
      },
    },
    MuiLink: {
      styleOverrides: { root: { color: colors.goldDark, textDecorationColor: 'rgba(133, 79, 11, 0.4)' } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.gold },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { '&.Mui-focused': { color: colors.goldDark } } },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          '&.Mui-selected': { backgroundColor: colors.navy, color: '#FFFFFF' },
          '&.Mui-selected:hover': { backgroundColor: colors.navyHover },
        },
      },
    },
  },
});

export default theme;
