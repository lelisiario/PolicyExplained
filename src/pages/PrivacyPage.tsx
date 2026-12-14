import { Box, Paper, Typography } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';
import { formatDate } from '../services/bills';

// Privacy page. Every line describes something the code actually does:
// Firebase sign-in and Analytics, the language choice in localStorage,
// the Census address lookup (address not saved), tracked items and the
// saved state + district in D1, error reports, and bill text sent to
// Workers AI for translation. Update the words in src/i18n (privacy) and
// PRIVACY_UPDATED below whenever any of that changes.

const PRIVACY_UPDATED = '2026-12-14';

const PrivacyPage = () => {
  const { m } = useI18n();
  const t = m.privacy;

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.4rem' }, color: colors.navy, mb: 1 }}>
        {t.title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        {t.updated(formatDate(PRIVACY_UPDATED, m.locale))}
      </Typography>
      <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7, mb: 3 }}>{t.intro}</Typography>

      <Paper sx={{ p: { xs: 2.5, md: 4 } }}>
        {t.sections.map((section, i) => (
          <Box key={section.title} sx={{ mb: i === t.sections.length - 1 ? 0 : 3 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ color: colors.navy }}>
              {section.title}
            </Typography>
            <Box component="ul" sx={{ pl: 3, my: 0 }}>
              {section.items.map((item) => (
                <Typography component="li" key={item} sx={{ lineHeight: 1.7, mb: 0.75 }}>
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default PrivacyPage;
