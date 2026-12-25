import { useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import BalanceIcon from '@mui/icons-material/Balance';
import FeatureCard from '../components/FeatureCard';
import StudyChecks from '../components/StudyChecks';
import { Issue, fetchIssues } from '../services/issues';
import { useI18n } from '../i18n/I18nContext';
import { DEFAULT_LANGUAGE } from '../i18n/languages';

// The list of issue guides.
const IssuesPage = () => {
  const { m, lang } = useI18n();
  const t = m.issues;
  const [issues, setIssues] = useState<Issue[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchIssues()
      .then((data) => !cancelled && setIssues(data.issues))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        {t.intro}
      </Typography>
      {lang !== DEFAULT_LANGUAGE && (
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
          {t.englishNote}
        </Typography>
      )}
      {error && <Alert severity="error" sx={{ mt: 3 }}>{t.error}</Alert>}
      {!issues && !error && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress aria-label={t.loading} />
        </Box>
      )}
      <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, mt: 3 }}>
        {(issues || []).map((issue) => (
          <FeatureCard
            key={issue.id}
            to={`/issues/${issue.id}`}
            icon={<BalanceIcon />}
            title={issue.title}
            text={issue.summary}
            linkText={t.read}
          />
        ))}
      </Box>
      <Box sx={{ mt: 3 }}>
        <StudyChecks />
      </Box>
    </Box>
  );
};

export default IssuesPage;
