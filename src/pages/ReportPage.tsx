import { Box, Paper, Typography } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';
import ReportForm from '../components/ReportForm';

// /report: report any problem on the site, and how corrections work.
const ReportPage = () => {
  const { m } = useI18n();
  const t = m.report;

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: colors.navy }}>
        {t.pageTitle}
      </Typography>
      <Typography sx={{ mb: 3 }}>{t.pageIntro}</Typography>
      <Paper sx={{ p: { xs: 2.5, md: 3 }, mb: 3 }}>
        <ReportForm />
      </Paper>
      <Box component="section" aria-labelledby="corrections-title">
        <Typography id="corrections-title" variant="h6" component="h2" gutterBottom sx={{ color: colors.navy }}>
          {t.correctionsTitle}
        </Typography>
        <Typography>{t.correctionsText}</Typography>
      </Box>
    </Box>
  );
};

export default ReportPage;
