import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Link, Paper, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';
import { PATREON_URL } from '../components/Footer';

// About page: the mission, what the site is, where its information comes
// from, how AI is used and how it is funded. It names no person on purpose:
// the site is about policy, not about who runs it.
// The words live in src/i18n (about), so every language stays in step.

const AboutPage = () => {
  const { m } = useI18n();
  const t = m.about;

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          textAlign: 'center',
          px: { xs: 2.5, md: 6 },
          py: { xs: 4, md: 6 },
          mb: { xs: 3, md: 4 },
          borderRadius: 4,
          backgroundColor: colors.cream,
          border: `1px solid ${colors.creamBorder}`,
        }}
      >
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: colors.navy, mb: 2 }}>
          {t.title}
        </Typography>
        <Typography component="p" sx={{ fontWeight: 700, fontSize: { xs: '1.15rem', md: '1.35rem' }, color: colors.goldDark, mb: 1.5 }}>
          {t.mission}
        </Typography>
        <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: 'text.secondary', maxWidth: 620, mx: 'auto', lineHeight: 1.6 }}>
          {t.missionText}
        </Typography>
      </Box>

      <Paper sx={{ p: { xs: 2.5, md: 4 }, mb: 3 }}>
        {t.sections.map((section, i) => (
          <Box key={section.title} sx={{ mb: i === t.sections.length - 1 ? 0 : 3 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ color: colors.navy }}>
              {section.title}
            </Typography>
            <Typography sx={{ lineHeight: 1.7 }}>{section.text}</Typography>
          </Box>
        ))}
      </Paper>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'center' }}>
        <Button
          variant="contained"
          color="secondary"
          href={PATREON_URL}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<OpenInNewIcon aria-hidden />}
        >
          {t.patreon}
        </Button>
        <Link component={RouterLink} to="/educational-resources#check-a-claim" sx={{ fontWeight: 600 }}>
          {t.learnMore}
        </Link>
        <Link component={RouterLink} to="/report" sx={{ fontWeight: 600 }}>
          {m.report.aboutLink}
        </Link>
      </Box>
    </Box>
  );
};

export default AboutPage;
