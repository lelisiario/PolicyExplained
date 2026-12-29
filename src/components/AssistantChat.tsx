import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Button, CircularProgress, Fab, IconButton, Link, Paper, TextField, Typography } from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CloseIcon from '@mui/icons-material/Close';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';
import OlderBillsNote from './OlderBillsNote';

// The question assistant: a round button in the bottom corner of every page
// that opens a small chat box. Answers come from the Python assistant Worker
// (assistant/) and use only official sources, which are listed under each
// answer. Anything that isn't a sourced answer shows one of the fixed,
// translated messages below instead, so nothing unsourced is ever shown.

type Kind = 'answer' | 'bills_only' | 'decline' | 'off_topic' | 'not_found' | 'resting' | 'slow_down' | 'error' | 'too_long';

interface Source {
  title: string;
  url: string;
  path?: string | null;
}

// The Issues page on the same topic, plus a study when the answer cites none
// and the issue's bills that it didn't cite.
interface Guide {
  title: string;
  path: string;
  study?: { title: string; url: string };
  bills?: Source[];
}

// Today's costs or waits, shown when an answer gives new ones without them.
interface Today {
  text: string;
  sources: { title: string; url: string }[];
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  kind?: Kind;
  sources?: Source[];
  guide?: Guide;
  today?: Today[];
}

const MAX_CHARS = 500;
const PREVIEW_KEY = 'pe-assistant-preview';

// Cloudflare's free allowance resets at midnight UTC; shown in the reader's own time.
function resetTime(lang: string): string {
  const now = new Date();
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
  try {
    return reset.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' });
  } catch {
    return reset.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }
}

function AssistantChat() {
  const { m, lang, dir } = useI18n();
  const t = m.assistant;
  const location = useLocation();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show the button only once the assistant Worker is connected. Visiting
  // any page with ?assistant=preview shows it anyway, to try the design.
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get('assistant') === 'preview') {
        window.localStorage.setItem(PREVIEW_KEY, '1');
      }
      if (window.localStorage.getItem(PREVIEW_KEY) === '1') setEnabled(true);
    } catch {
      // Private browsing can block storage.
    }
    fetch('/api/assistant/status')
      .then((res) => (res.ok ? (res.json() as Promise<{ enabled?: boolean }>) : null))
      .then((data) => {
        if (data?.enabled) setEnabled(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!enabled) return null;

  const billMatch = /^\/legislation\/([^/]+)$/.exec(location.pathname);
  const billId = billMatch ? decodeURIComponent(billMatch[1]) : null;

  const issueMatch = /^\/issues\/([a-z0-9-]+)$/.exec(location.pathname);
  const issueId = issueMatch ? issueMatch[1] : null;

  async function send(event: FormEvent) {
    event.preventDefault();
    const text = question.trim();
    if (!text || busy) return;
    if (text.length > MAX_CHARS) {
      setMessages((prev) => [...prev, { role: 'assistant', text: '', kind: 'too_long' }]);
      return;
    }
    const history = messages
      .filter((msg) => msg.role === 'user' || msg.kind === 'answer')
      .slice(-6)
      .map((msg) => ({ role: msg.role, text: msg.text }));
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setQuestion('');
    setBusy(true);
    let reply: Message = { role: 'assistant', text: '', kind: 'error' };
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text, lang, bill_id: billId, issue_id: issueId, history }),
      });
      const data: any = await res.json().catch(() => null);
      if (data?.kind === 'answer' && typeof data.answer === 'string') {
        reply = { role: 'assistant', text: data.answer, kind: 'answer', sources: data.sources || [] };
        if (Array.isArray(data.today)) reply.today = data.today;
      } else if (data?.kind === 'bills_only' && Array.isArray(data.bills) && data.bills.length) {
        // The assistant found matching bills but couldn't answer from them.
        reply = { role: 'assistant', text: '', kind: 'bills_only', sources: data.bills };
      } else if (data?.kind) {
        reply = { role: 'assistant', text: '', kind: data.kind as Kind };
      }
      if (typeof data?.guide?.title === 'string' && /^\/issues\/[a-z0-9-]+$/.test(data.guide.path)) {
        reply.guide = data.guide;
      }
    } catch {
      // Leave the "something went wrong" message.
    }
    setMessages((prev) => [...prev, reply]);
    setBusy(false);
  }

  function fixedMessage(kind: Kind | undefined): string {
    switch (kind) {
      case 'decline':
        return t.decline;
      case 'off_topic':
        return t.offTopic;
      case 'not_found':
        return t.notFound;
      case 'bills_only':
        return t.billsOnly;
      case 'resting':
        return t.resting(resetTime(lang));
      case 'slow_down':
        return t.slowDown;
      case 'too_long':
        return t.tooLong;
      default:
        return t.error;
    }
  }

  const corner = dir === 'rtl' ? { left: 20 } : { right: 20 };

  return (
    <>
      {open && (
        <Paper
          role="dialog"
          aria-label={t.title}
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 88,
            ...corner,
            zIndex: 1300,
            width: 'min(380px, calc(100vw - 40px))',
            height: 'min(560px, calc(100vh - 120px))',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 3,
            overflow: 'hidden',
            border: `1px solid ${colors.border}`,
          }}
        >
          <Box
            sx={{
              bgcolor: colors.navy,
              color: '#FFFFFF',
              px: 2,
              py: 1.25,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography component="h2" sx={{ fontWeight: 600, fontSize: '1rem' }}>
              {t.title}
            </Typography>
            <IconButton onClick={() => setOpen(false)} aria-label={t.close} sx={{ color: '#FFFFFF' }} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box ref={listRef} aria-live="polite" sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: colors.page }}>
            <Typography variant="body2" sx={{ color: colors.textMuted, mb: 2 }}>
              {t.intro}
            </Typography>
            {messages.map((msg, i) =>
              msg.role === 'user' ? (
                <Box key={i} sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1.5 }}>
                  <Box
                    dir="auto"
                    sx={{
                      bgcolor: colors.navy,
                      color: '#FFFFFF',
                      px: 1.5,
                      py: 1,
                      borderRadius: 2,
                      maxWidth: '85%',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    {msg.text}
                  </Box>
                </Box>
              ) : (
                <Box
                  key={i}
                  sx={{
                    bgcolor: '#FFFFFF',
                    border: `1px solid ${msg.kind === 'answer' ? colors.border : colors.creamBorder}`,
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    mb: 1.5,
                    maxWidth: '92%',
                  }}
                >
                  <Typography dir="auto" variant="body2" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    {msg.kind === 'answer' ? msg.text : fixedMessage(msg.kind)}
                  </Typography>
                  {msg.today?.map((item, j) => (
                    <Typography key={j} dir="auto" variant="body2" sx={{ mt: 1, wordBreak: 'break-word' }}>
                      {j === 0 && <strong style={{ display: 'block' }}>{m.issues.today}</strong>} <span lang="en">{item.text}</span>{' '}
                      {item.sources.map((s) => (
                        <Link key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" lang="en" sx={{ color: colors.goldDark, fontSize: '0.8125rem', me: 0.5 }}>
                          [{s.title}]
                        </Link>
                      ))}
                    </Typography>
                  ))}
                  {msg.kind === 'not_found' && (
                    <Typography dir="auto" variant="body2" sx={{ mt: 0.5 }}>
                      <OlderBillsNote />
                    </Typography>
                  )}
                  {(msg.kind === 'not_found' || msg.kind === 'resting') && (
                    <Link component={RouterLink} to="/legislation" variant="body2" sx={{ color: colors.goldDark, mt: 0.5, display: 'inline-block' }}>
                      {t.searchLink}
                    </Link>
                  )}
                  {(msg.kind === 'answer' || msg.kind === 'bills_only') && !!msg.sources?.length && (
                    <Box sx={{ mt: 1, pt: 1, borderTop: `1px solid ${colors.border}` }}>
                      {msg.kind === 'answer' && (
                        <Typography variant="caption" sx={{ color: colors.textMuted, fontWeight: 600 }}>
                          {t.sources}
                        </Typography>
                      )}
                      <Box component="ol" sx={{ m: 0, mt: 0.5, ps: 2.5 }}>
                        {msg.sources.map((s, j) => (
                          <Box component="li" key={j} sx={{ fontSize: '0.8125rem', mb: 0.5 }}>
                            <Link href={s.url} target="_blank" rel="noopener noreferrer" sx={{ color: colors.goldDark }}>
                              {s.title}
                            </Link>
                            {s.path && (
                              <>
                                {' · '}
                                <Link component={RouterLink} to={s.path} sx={{ color: colors.goldDark }}>
                                  {t.openHere}
                                </Link>
                              </>
                            )}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  )}
                  {msg.guide && (
                    <Box sx={{ mt: 1, pt: 1, borderTop: `1px solid ${colors.border}`, fontSize: '0.8125rem' }}>
                      {msg.guide.study && (
                        <Box sx={{ mb: 0.5 }}>
                          <strong>{t.study}</strong>{' '}
                          <Link href={msg.guide.study.url} target="_blank" rel="noopener noreferrer" lang="en" sx={{ color: colors.goldDark }}>
                            {msg.guide.study.title}
                          </Link>
                        </Box>
                      )}
                      {!!msg.guide.bills?.length && (
                        <Box sx={{ mb: 0.5 }}>
                          <strong style={{ display: 'block' }}>{m.issues.bills}</strong>
                          {msg.guide.bills.map((bill) => (
                            <Box key={bill.url}>
                              <Link href={bill.url} target="_blank" rel="noopener noreferrer" lang="en" sx={{ color: colors.goldDark }}>
                                {bill.title}
                              </Link>
                              {bill.path && (
                                <>
                                  {' · '}
                                  <Link component={RouterLink} to={bill.path} sx={{ color: colors.goldDark }}>
                                    {t.openHere}
                                  </Link>
                                </>
                              )}
                            </Box>
                          ))}
                        </Box>
                      )}
                      <strong>{t.guide}</strong>{' '}
                      <Link component={RouterLink} to={msg.guide.path} lang="en" sx={{ color: colors.goldDark }}>
                        {msg.guide.title}
                      </Link>
                    </Box>
                  )}
                </Box>
              )
            )}
            {busy && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: colors.textMuted }}>
                <CircularProgress size={16} sx={{ color: colors.gold }} />
                <Typography variant="body2">{t.thinking}</Typography>
              </Box>
            )}
          </Box>

          <Box component="form" onSubmit={send} sx={{ p: 1.5, borderTop: `1px solid ${colors.border}`, bgcolor: '#FFFFFF' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                inputRef={inputRef}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={t.placeholder}
                size="small"
                fullWidth
                multiline
                maxRows={4}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
                }}
                slotProps={{ htmlInput: { 'aria-label': t.placeholder, maxLength: MAX_CHARS + 50, dir: 'auto' } }}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={busy || !question.trim()}
                sx={{ bgcolor: colors.navy, '&:hover': { bgcolor: colors.navyHover }, flexShrink: 0 }}
              >
                {t.send}
              </Button>
            </Box>
            <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', mt: 0.75 }}>
              {t.checkNote}
            </Typography>
          </Box>
        </Paper>
      )}

      <Fab
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.close : t.button}
        aria-expanded={open}
        sx={{
          position: 'fixed',
          bottom: 20,
          ...corner,
          zIndex: 1300,
          bgcolor: colors.gold,
          color: colors.navy,
          '&:hover': { bgcolor: colors.goldLight },
        }}
      >
        {open ? <CloseIcon /> : <ChatBubbleOutlineIcon />}
      </Fab>
    </>
  );
}

export default AssistantChat;
