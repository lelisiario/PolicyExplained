import { FormEvent, useContext, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Divider, Link, Paper, TextField, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { Messages } from '../i18n/en';

// Turns Firebase's error codes into plain sentences.
function friendlyError(err: any, m: Messages): string {
  const e = m.login.errors;
  const code: string = err?.code || '';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
    return e.wrongPassword;
  if (code.includes('email-already-in-use')) return e.emailInUse;
  if (code.includes('weak-password')) return e.weakPassword;
  if (code.includes('invalid-email')) return e.invalidEmail;
  if (code.includes('popup-closed-by-user')) return e.popupClosed;
  if (code.includes('unauthorized-domain')) return e.unauthorizedDomain;
  if (code.includes('too-many-requests')) return e.tooManyRequests;
  return err?.message || m.common.tryAgainError;
}

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);

  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { m } = useI18n();
  // Send people back to the page they came from, like a bill they wanted to track.
  const from: string = (location.state as any)?.from && (location.state as any).from !== '/login' ? (location.state as any).from : '/dashboard';

  if (!authContext) return <Alert severity="error">{m.login.unavailable}</Alert>;
  const { currentUser, login, signup, loginWithGoogle, resetPassword } = authContext;
  if (currentUser) return <Navigate to={from} replace />;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);
    try {
      if (isSigningUp) await signup(email, password);
      else await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(friendlyError(err, m));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError(friendlyError(err, m));
    }
  };

  const handleReset = async () => {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError(m.login.typeEmailFirst);
      return;
    }
    try {
      await resetPassword(email.trim());
      setNotice(m.login.resetSent(email.trim()));
    } catch (err) {
      setError(friendlyError(err, m));
    }
  };

  return (
    <Box sx={{ maxWidth: 420, mx: 'auto', my: { xs: 3, md: 6 }, px: 2 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {isSigningUp ? m.login.createTitle : m.login.welcomeTitle}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {isSigningUp ? m.login.createText : m.login.welcomeText}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {notice && <Alert severity="success" sx={{ mb: 2 }}>{notice}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label={m.login.email}
            type="email"
            autoComplete="email"
            fullWidth
            required
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label={m.login.password}
            type="password"
            autoComplete={isSigningUp ? 'new-password' : 'current-password'}
            fullWidth
            required
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {!isSigningUp && (
            <Link component="button" type="button" variant="body2" onClick={handleReset}>
              {m.login.forgot}
            </Link>
          )}
          <Button type="submit" variant="contained" fullWidth disabled={busy} sx={{ mt: 2 }}>
            {isSigningUp ? m.login.signUp : m.login.signIn}
          </Button>
        </Box>

        <Divider sx={{ my: 3 }}>{m.login.or}</Divider>

        <Button variant="outlined" fullWidth onClick={handleGoogleSignIn}>
          {m.login.google}
        </Button>

        <Typography sx={{ textAlign: 'center', mt: 3 }}>
          {isSigningUp ? m.login.haveAccount : m.login.noAccount}{' '}
          <Link
            component="button"
            type="button"
            onClick={() => {
              setIsSigningUp(!isSigningUp);
              setError('');
              setNotice('');
            }}
          >
            {isSigningUp ? m.login.signInHere : m.login.signUpHere}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
