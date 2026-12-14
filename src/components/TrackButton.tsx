import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { AuthContext } from '../context/AuthContext';
import { TrackedContext, TrackedType } from '../context/TrackedContext';
import { useI18n, label } from '../i18n/I18nContext';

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
  const { m } = useI18n();

  if (!auth?.currentUser || !tracked) {
    return (
      <Button
        variant="outlined"
        startIcon={<BookmarkBorderIcon />}
        onClick={() => navigate('/login', { state: { from: location.pathname } })}
      >
        {m.track.signInToTrack}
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
      setError(err.message ? label(m.serverErrors, err.message) : m.common.saveError);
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
        {isOn ? m.track.tracking : m.track.track}
      </Button>
      {error && (
        <span role="alert" style={{ color: '#8A4B08', marginInlineStart: 8, fontSize: 14 }}>
          {error}
        </span>
      )}
    </>
  );
};

export default TrackButton;
