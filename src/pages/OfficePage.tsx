import { Box, Link, Typography } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';

type Office = 'president' | 'vice-president' | 'scotus';

// Plain explanations of each office, with a link to its official site for
// who holds it today. Names aren't hard-coded here so they never go stale.
// The words themselves are in src/i18n (offices).
const OFFICES: Record<Office, { key: 'president' | 'vicePresident' | 'scotus'; linkUrl: string }> = {
  president: { key: 'president', linkUrl: 'https://www.whitehouse.gov/' },
  'vice-president': { key: 'vicePresident', linkUrl: 'https://www.whitehouse.gov/' },
  scotus: { key: 'scotus', linkUrl: 'https://www.supremecourt.gov/' },
};

const OfficePage = ({ office }: { office: Office }) => {
  const { m } = useI18n();
  const info = { ...m.offices[OFFICES[office].key], linkUrl: OFFICES[office].linkUrl };
  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {info.title}
      </Typography>
      {info.paragraphs.map((p) => (
        <Typography key={p} sx={{ mb: 2 }}>
          {p}
        </Typography>
      ))}
      <Link href={info.linkUrl} target="_blank" rel="noopener noreferrer">
        {info.linkLabel}
      </Link>
    </Box>
  );
};

export default OfficePage;
