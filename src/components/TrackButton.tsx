import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { AuthContext } from '../context/AuthContext';
import { TrackedContext, TrackedType } from '../context/TrackedContext';

interface TrackButtonProps {
  type: TrackedType;
  id: string;
}

const TrackButton = ({ type, id }: TrackButtonProps) => {
  const auth = useContext(AuthContext);
  const tracked = useContext(TrackedContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!auth?.currentUser || !tracked) {
    return (
      <Button
        variant="outlined"
        startIcon={<BookmarkBorderIcon />}
        onClick={() => navigate('/login', { state: { from: location.pathname } })}
      >
        Sign in to track
      </Button>
    );
  }

  const isOn = tracked.isTracked(type, id);

  const toggle = async () => {
    setBusy(true);
    setError('');
    try {
      if (isOn) await tracked.untrack(type, id);
      else await tracked.track(type, id);
    } catch (err: any) {
      setError(err.message || "That didn't save. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button
        variant={isOn ? 'contained' : 'outlined'}
        startIcon={isOn ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        onClick={toggle}
        disabled={busy}
        aria-pressed={isOn}
      >
        {isOn ? 'Tracking' : 'Track'}
      </Button>
      {error && (
        <span role="alert" style={{ color: '#b00020', marginLeft: 8, fontSize: 14 }}>
          {error}
        </span>
      )}
    </>
  );
};

export default TrackButton;
