import { FormEvent, useContext, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Divider, Link, Paper, TextField, Typography } from '@mui/material';
import { AuthContext } from '../context/AuthContext';

// Turns Firebase's error codes into plain sentences.
function friendlyError(err: any): string {
  const code: string = err?.code || '';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
    return "That email and password don't match an account.";
  if (code.includes('email-already-in-use')) return 'There is already an account with that email. Try signing in.';
  if (code.includes('weak-password')) return 'Please use a password with at least 6 characters.';
  if (code.includes('invalid-email')) return 'Please enter a valid email address.';
  if (code.includes('popup-closed-by-user')) return 'The Google window was closed before signing in finished.';
  if (code.includes('unauthorized-domain')) return "Sign-in isn't set up for this web address yet.";
  if (code.includes('too-many-requests')) return 'Too many tries. Please wait a few minutes and try again.';
  return err?.message || 'Something went wrong. Please try again.';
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
  // Send people back to the page they came from, like a bill they wanted to track.
  const from: string = (location.state as any)?.from && (location.state as any).from !== '/login' ? (location.state as any).from : '/dashboard';

  if (!authContext) return <Alert severity="error">Sign-in isn't available right now.</Alert>;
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
      setError(friendlyError(err));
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
      setError(friendlyError(err));
    }
  };

  const handleReset = async () => {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError('Type your email above first, then choose "Forgot your password?" again.');
      return;
    }
    try {
      await resetPassword(email.trim());
      setNotice(`If there's an account for ${email.trim()}, a reset link is on its way.`);
    } catch (err) {
      setError(friendlyError(err));
    }
  };

  return (
    <Box sx={{ maxWidth: 420, mx: 'auto', my: { xs: 3, md: 6 }, px: 2 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {isSigningUp ? 'Create an account' : 'Welcome back'}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {isSigningUp
            ? 'An account lets you track bills and officials on your Dashboard.'
            : 'Sign in to see the bills and officials you track.'}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {notice && <Alert severity="success" sx={{ mb: 2 }}>{notice}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Email address"
            type="email"
            autoComplete="email"
            fullWidth
            required
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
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
              Forgot your password?
            </Link>
          )}
          <Button type="submit" variant="contained" fullWidth disabled={busy} sx={{ mt: 2 }}>
            {isSigningUp ? 'Sign up' : 'Sign in'}
          </Button>
        </Box>

        <Divider sx={{ my: 3 }}>or</Divider>

        <Button variant="outlined" fullWidth onClick={handleGoogleSignIn}>
          Continue with Google
        </Button>

        <Typography sx={{ textAlign: 'center', mt: 3 }}>
          {isSigningUp ? 'Already have an account?' : "Don't have an account yet?"}{' '}
          <Link
            component="button"
            type="button"
            onClick={() => {
              setIsSigningUp(!isSigningUp);
              setError('');
              setNotice('');
            }}
          >
            {isSigningUp ? 'Sign in here' : 'Sign up here'}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
