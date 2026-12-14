import { useContext, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, LinearProgress, Paper, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { LANGUAGES } from '../i18n/languages';
import { colors } from '../theme';
import OwnerReports from '../components/OwnerReports';

// Owner-only page at /usage: how much of today's free translation allowance
// the site has used. It isn't linked anywhere; the server only answers the
// account named in the OWNER_EMAIL secret. Kept in English on purpose.

interface Usage {
  today: number;
  cap: number;
  free_limit: number;
  resets_at: string;
  by_language: Record<string, number>;
  days: { date: string; used: number }[];
}

const fmt = (n: number) => n.toLocaleString('en-US');

function languageName(code: string) {
  return LANGUAGES.find((l) => l.code === code)?.englishName || code;
}

function timeUntil(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return 'any minute now';
  const h = Math.floor(ms / 3600000);
  const m = Math.round((ms % 3600000) / 60000);
  return h > 0 ? `in ${h} h ${m} min` : `in ${m} min`;
}

function UsagePage() {
  const auth = useContext(AuthContext);
  const user = auth?.currentUser;
  const [usage, setUsage] = useState<Usage | null>(null);
  const [problem, setProblem] = useState<{ text: string; id?: string } | null>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/usage', { headers: { Authorization: `Bearer ${token}` } });
        const data: any = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.ok) setUsage(data);
        else if (data.error === 'not_owner') {
          setProblem(
            data.owner_set
              ? { text: 'Only the site owner can see this page.', id: data.your_id }
              : {
                  text: 'This page is ready, but the site doesn’t know who its owner is yet. In Cloudflare, add a Secret named OWNER_EMAIL with the email you sign in with, or with the account ID below.',
                  id: data.your_id,
                }
          );
        } else setProblem({ text: 'The usage numbers couldn’t be loaded. Please try again in a minute.' });
      } catch {
        if (!cancelled) setProblem({ text: 'The usage numbers couldn’t be loaded. Please try again in a minute.' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (!user) {
    return (
      <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Translation usage
        </Typography>
        <Typography sx={{ mb: 2 }}>Sign in with the site owner's account to see this page.</Typography>
        <Button variant="contained" component={RouterLink} to="/login">
          Sign in
        </Button>
      </Box>
    );
  }

  if (problem) {
    return (
      <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Translation usage
        </Typography>
        <Alert severity="info">
          {problem.text}
          {problem.id && (
            <Box component="span" sx={{ display: 'block', mt: 1 }}>
              Your account ID: <code>{problem.id}</code>
            </Box>
          )}
        </Alert>
      </Box>
    );
  }

  if (!usage) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress aria-label="Loading usage" />
      </Box>
    );
  }

  // When Cloudflare itself reports the allowance used up, the site records a
  // full day's worth, so the shown total never goes past the cap.
  const used = Math.min(usage.today, usage.cap);
  const share = (used / usage.cap) * 100;
  const left = usage.cap - used;
  const languages = Object.entries(usage.by_language).sort((a, b) => b[1] - a[1]);
  const split = languages.reduce((sum, [, n]) => sum + n, 0);
  const unsplit = Math.max(0, used - split);
  const resetTime = new Date(usage.resets_at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Translation usage
      </Typography>
      <Typography sx={{ color: colors.textMuted, mb: 3 }}>
        Bill translations use Cloudflare's free daily allowance of {fmt(usage.free_limit)} units. The site stops
        translating at {fmt(usage.cap)} to leave a margin, and shows bills in English until the reset.
      </Typography>

      <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
        <Typography variant="h3" component="p" sx={{ fontWeight: 700 }}>
          {fmt(used)}{' '}
          <Typography component="span" sx={{ fontSize: '1.1rem', color: colors.textMuted, fontWeight: 400 }}>
            of {fmt(usage.cap)} used today
          </Typography>
        </Typography>
        <LinearProgress
          variant="determinate"
          value={share}
          aria-label="Share of today's translation allowance used"
          sx={{
            height: 10,
            borderRadius: 5,
            my: 2,
            backgroundColor: colors.chip,
            '& .MuiLinearProgress-bar': { backgroundColor: share >= 90 ? colors.navy : colors.gold },
          }}
        />
        <Typography>
          {left > 0 ? `${fmt(left)} left.` : 'Translating is paused for today.'} Resets at {resetTime} your time (
          {timeUntil(usage.resets_at)}).
        </Typography>
      </Paper>

      <Typography variant="h6" component="h2" gutterBottom>
        Today by language
      </Typography>
      {languages.length === 0 && unsplit === 0 ? (
        <Typography sx={{ color: colors.textMuted, mb: 3 }}>No translations yet today.</Typography>
      ) : (
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 3 }}>
          {languages.map(([code, n]) => (
            <Box
              component="li"
              key={code}
              sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: `1px solid ${colors.border}` }}
            >
              <span>{languageName(code)}</span>
              <span>{fmt(n)}</span>
            </Box>
          ))}
          {unsplit > 0 && (
            <Box
              component="li"
              sx={{ display: 'flex', justifyContent: 'space-between', py: 1, color: colors.textMuted }}
            >
              <span>Not split by language</span>
              <span>{fmt(unsplit)}</span>
            </Box>
          )}
        </Box>
      )}

      <Typography variant="h6" component="h2" gutterBottom>
        Last 7 days
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {usage.days.length === 0 && <Typography sx={{ color: colors.textMuted }}>No usage recorded yet.</Typography>}
        {[...usage.days].reverse().map((d) => (
          <Box
            component="li"
            key={d.date}
            sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: `1px solid ${colors.border}` }}
          >
            <span>
              {new Date(`${d.date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <span>{fmt(Math.min(d.used, usage.cap))}</span>
          </Box>
        ))}
      </Box>
      <Typography variant="body2" sx={{ color: colors.textMuted, mt: 2 }}>
        Days count from 4 PM to 4 PM Pacific, matching Cloudflare's reset. "Not split by language" covers translations
        made before this page existed, or a day when Cloudflare itself said the allowance was used up.
      </Typography>
      <OwnerReports user={user} />
    </Box>
  );
}

export default UsagePage;
