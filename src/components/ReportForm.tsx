import { FormEvent, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Alert, Box, Button, Stack, TextField } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';
import { sendReport } from '../services/reports';

interface Props {
  billId?: string;
  onCancel?: () => void;
  autoFocus?: boolean;
}

// The report-a-mistake form, used in the bill page's dialog and on /report.
const ReportForm = ({ billId, onCancel, autoFocus }: Props) => {
  const { m, lang } = useI18n();
  const t = m.report;
  const { pathname } = useLocation();
  const openedAt = useRef(Date.now());
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [problem, setProblem] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (message.trim().length < 5) {
      setProblem(t.tooShort);
      return;
    }
    setProblem('');
    setState('sending');
    const result = await sendReport({
      message: message.trim(),
      email: email.trim(),
      page: pathname,
      bill_id: billId,
      lang,
      website,
      elapsed_ms: Date.now() - openedAt.current,
    });
    if (result === 'ok') {
      setState('sent');
      return;
    }
    setState('idle');
    setProblem(result === 'too_many' ? t.tooMany : result === 'bad_email' ? t.badEmail : t.error);
  };

  if (state === 'sent') {
    return (
      <Box>
        <Alert severity="success" sx={{ mb: onCancel ? 2 : 0 }} role="status">
          {t.thanks}
        </Alert>
        {onCancel && (
          <Box sx={{ textAlign: 'end' }}>
            <Button onClick={onCancel}>{t.close}</Button>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={submit} noValidate>
      <Stack spacing={2}>
        <TextField
          label={t.messageLabel}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          multiline
          minRows={4}
          required
          autoFocus={autoFocus}
          slotProps={{ htmlInput: { maxLength: 2000 } }}
        />
        <TextField
          label={t.emailLabel}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          helperText={t.emailHelp}
          autoComplete="email"
          slotProps={{ htmlInput: { maxLength: 200, dir: 'ltr' } }}
        />
        {/* Hidden from people and screen readers; only bots fill it in. */}
        <Box aria-hidden sx={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </Box>
        {problem && (
          <Alert severity="warning" role="alert">
            {problem}
          </Alert>
        )}
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          {onCancel && <Button onClick={onCancel}>{m.common.cancel}</Button>}
          <Button type="submit" variant="contained" disabled={state === 'sending'}>
            {state === 'sending' ? t.sending : t.send}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ReportForm;
