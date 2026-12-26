import { Box, Typography } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';

// How the Issues section chooses studies and treats them all alike.
const StudyChecks = () => {
  const t = useI18n().m.issues;
  return (
    <Box id="checks" sx={{ p: 2.5, borderRadius: 2, bgcolor: colors.cream, border: `1px solid ${colors.creamBorder}`, scrollMarginTop: '80px' }}>
      <Typography component="h3" sx={{ fontWeight: 600, mb: 0.5 }}>
        {t.checksTitle}
      </Typography>
      <Typography variant="body2">{t.checksIntro}</Typography>
      <Box component="ol" sx={{ pl: 2.5, mt: 1, mb: 0 }}>
        {t.checks.map((check) => (
          <Typography component="li" variant="body2" key={check.term} sx={{ mb: 0.5, lineHeight: 1.6 }}>
            <strong>{check.term}:</strong> {check.text}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default StudyChecks;
