import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, Link, Typography } from '@mui/material';
import type { User } from 'firebase/auth';
import { LANGUAGES } from '../i18n/languages';
import { colors } from '../theme';

// Owner-only list of readers' mistake reports, shown on /usage. Kept in
// English on purpose. "Mark handled" deletes the report from the database.

interface Report {
  id: number;
  created_at: string;
  page: string;
  bill_id: string | null;
  message: string;
  email: string | null;
  lang: string | null;
}

const OwnerReports = ({ user }: { user: User }) => {
  const [reports, setReports] = useState<Report[] | null>(null);
  const [problem, setProblem] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/reports', { headers: { Authorization: `Bearer ${token}` } });
        const data: any = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.ok) setReports(data.reports || []);
        else setProblem('Reports couldn’t be loaded. Please try again in a minute.');
      } catch {
        if (!cancelled) setProblem('Reports couldn’t be loaded. Please try again in a minute.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const markHandled = async (id: number) => {
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/admin/reports/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error();
      setReports((list) => (list || []).filter((r) => r.id !== id));
    } catch {
      setProblem('That report couldn’t be removed. Please try again.');
    }
  };

  return (
    <Box component="section" aria-labelledby="owner-reports-title" sx={{ mt: 5 }}>
      <Typography id="owner-reports-title" variant="h5" component="h2" gutterBottom>
        Reported mistakes
      </Typography>
      <Typography sx={{ color: colors.textMuted, mb: 2 }}>
        Readers send these with the Report a mistake button. Check each one against the official source, then mark it
        handled to delete it. No email is sent; reply yourself if the reader left an address.
      </Typography>
      {problem && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {problem}
        </Alert>
      )}
      {reports && reports.length === 0 && <Typography sx={{ color: colors.textMuted }}>No reports right now.</Typography>}
      {reports?.map((r) => (
        <Box key={r.id} sx={{ py: 2, borderBottom: `1px solid ${colors.border}` }}>
          <Typography variant="body2" sx={{ color: colors.textMuted, mb: 0.5 }}>
            {new Date(r.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
            {' · '}
            <Link component={RouterLink} to={r.page}>
              {r.bill_id ? `Bill ${r.bill_id}` : r.page}
            </Link>
            {r.lang && r.lang !== 'en' ? ` · ${LANGUAGES.find((l) => l.code === r.lang)?.englishName || r.lang}` : ''}
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-line', mb: 1 }} dir="auto">
            {r.message}
          </Typography>
          {r.email && (
            <Typography variant="body2" sx={{ mb: 1 }}>
              Reply to: <code>{r.email}</code>
            </Typography>
          )}
          <Button size="small" variant="outlined" onClick={() => markHandled(r.id)}>
            Mark handled
          </Button>
        </Box>
      ))}
    </Box>
  );
};

export default OwnerReports;
