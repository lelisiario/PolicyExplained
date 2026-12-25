import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Box, Button, Chip, CircularProgress, Divider, Link, Stack, Typography } from '@mui/material';
import { congressGovUrl, fetchBill, formatDate } from '../services/bills';
import { NewsItem, fetchBillNews } from '../services/news';
import { BillExplainer, fetchBillExplainer } from '../services/explainers';
import NewsList from '../components/NewsList';
import { BillTranslation, fetchBillTranslation } from '../services/translations';
import { useI18n, label } from '../i18n/I18nContext';
import { DEFAULT_LANGUAGE, colonFor } from '../i18n/languages';
import { isolateLatin } from '../i18n/bidi';
import { BillDetail } from '../types/Legislation';
import TrackButton from '../components/TrackButton';
import ReportButton from '../components/ReportButton';
import { colors, statusStyle } from '../theme';
import OlderBillsNote from '../components/OlderBillsNote';

const BillDetailPage = () => {
  const { id = '' } = useParams();
  const [bill, setBill] = useState<BillDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { m, lang, dir } = useI18n();
  // In another language, the bill's title, latest action and summary are
  // translated the first time anyone opens it, then saved for everyone.
  const [translation, setTranslation] = useState<BillTranslation | null>(null);
  const [translating, setTranslating] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [explainer, setExplainer] = useState<BillExplainer | null>(null);
  const [explaining, setExplaining] = useState(false);

  useEffect(() => {
    setNews([]);
    if (!id) return;
    let cancelled = false;
    fetchBillNews(id)
      .then((data) => !cancelled && setNews(data.items))
      .catch(() => {}); // The box just stays hidden.
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchBill(id)
      .then((data) => {
        if (!cancelled) setBill(data.bill);
      })
      .catch((err) => {
        console.error('Failed to load bill:', err);
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    setExplainer(null);
    if (!bill?.official_summary) return;
    let cancelled = false;
    setExplaining(true);
    fetchBillExplainer(bill.id, lang)
      .then((data) => !cancelled && setExplainer(data))
      .catch(() => {}) // The plain-words box just stays hidden.
      .finally(() => !cancelled && setExplaining(false));
    return () => {
      cancelled = true;
    };
  }, [bill, lang]);

  useEffect(() => {
    setTranslation(null);
    setShowEnglish(false);
    if (!bill || lang === DEFAULT_LANGUAGE) return;
    let cancelled = false;
    setTranslating(true);
    fetchBillTranslation(bill.id, lang)
      .then((t) => {
        if (!cancelled) setTranslation(t);
      })
      .catch(() => {
        if (!cancelled) setTranslation({ status: 'error', lang });
      })
      .finally(() => {
        if (!cancelled) setTranslating(false);
      });
    return () => {
      cancelled = true;
    };
  }, [bill, lang]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress aria-label={m.bill.loading} />
      </Box>
    );
  }

  if (error || !bill) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {m.bill.notFound} <OlderBillsNote />
        </Alert>
        <Button component={RouterLink} to="/legislation">
          {m.bill.back}
        </Button>
      </Box>
    );
  }

  const number = bill.bill_number.split(' ').pop() || '';
  const officialUrl = congressGovUrl(bill.congress, bill.bill_type, number);
  // The summary's label (like "Introduced in Senate") comes from Congress.gov in
  // English, so it is kept in its own left-to-right piece.
  const summaryNoteLabel = bill.official_summary?.label || '';
  const summaryNoteDate = bill.official_summary ? formatDate(bill.official_summary.date, m.locale) : '';

  // Use the translated words where they exist, unless the reader asked for the English.
  const useTranslation = translation && !showEnglish;
  // Only translated text gets the right-to-left fix; English text is left as it is.
  const title = (useTranslation && isolateLatin(translation.title, dir)) || bill.title;
  const latestAction = (useTranslation && isolateLatin(translation.latest_action, dir)) || bill.latest_action;
  const summaryText = (useTranslation && isolateLatin(translation.summary, dir)) || bill.official_summary?.text;
  const anyTranslated = Boolean(translation && (translation.title || translation.latest_action || translation.summary));
  const summaryInEnglish = Boolean(translation && anyTranslated && bill.official_summary && !translation.summary && !showEnglish);

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Button component={RouterLink} to="/legislation" sx={{ mb: 2 }}>
        {m.bill.back}
      </Button>

      <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', rowGap: 1 }}>
        <Chip label={bill.bill_number} sx={{ fontWeight: 'bold' }} />
        <Chip label={label(m.statuses, bill.status)} sx={{ backgroundColor: statusStyle(bill.status).bg, color: statusStyle(bill.status).fg }} />
        <Chip label={label(m.chambers, bill.chamber)} variant="outlined" />
        <Chip label={m.bills.congress(bill.congress)} variant="outlined" />
        {bill.policy_area && <Chip label={label(m.policyAreas, bill.policy_area)} variant="outlined" />}
      </Stack>

      {lang !== DEFAULT_LANGUAGE && (translating || translation) && (
        <Alert severity="info" sx={{ mb: 2 }} aria-live="polite">
          {translating && (
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <CircularProgress size={16} aria-hidden />
              <span>{m.bill.translating}</span>
            </Stack>
          )}
          {translation && anyTranslated && (
            <>
              {m.bill.machineNote}{' '}
              <Link component="button" type="button" onClick={() => setShowEnglish(!showEnglish)} sx={{ verticalAlign: 'baseline' }}>
                {showEnglish ? m.bill.showTranslation : m.bill.showEnglish}
              </Link>
            </>
          )}
          {translation && !anyTranslated && (translation.status === 'limit' ? m.bill.limitNote : m.bill.errorNote)}
        </Alert>
      )}

      <Typography
        variant="h4"
        component="h1"
        lang={useTranslation && translation.title ? lang : 'en'}
        dir="auto"
        sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}
      >
        {title}
      </Typography>

      <Box sx={{ mb: 3 }}>
        <TrackButton type="bill" id={bill.id} />
      </Box>

      <Box
        component="dl"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, rowGap: 1, columnGap: 2, mb: 3, '& dt': { fontWeight: 'bold' }, '& dd': { m: 0 } }}
      >
        {bill.sponsor && (
          <>
            <dt>{m.bill.sponsor}</dt>
            <dd>
              {bill.sponsor.bioguide_id ? (
                <Link component={RouterLink} to={`/members/${bill.sponsor.bioguide_id}`}>
                  {bill.sponsor.name}
                </Link>
              ) : (
                bill.sponsor.name
              )}
            </dd>
          </>
        )}
        {bill.cosponsor_count !== null && (
          <>
            <dt>{m.bill.cosponsors}</dt>
            <dd>{bill.cosponsor_count}</dd>
          </>
        )}
        {bill.introduced_date && (
          <>
            <dt>{m.bill.introduced}</dt>
            <dd>{formatDate(bill.introduced_date, m.locale)}</dd>
          </>
        )}
        {latestAction && (
          <>
            <dt>{m.bill.latestAction}</dt>
            <dd>
              {bill.latest_action_date ? `${formatDate(bill.latest_action_date, m.locale)}${colonFor(lang)} ` : ''}
              <bdi>{latestAction}</bdi>
            </dd>
          </>
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      {(explaining || explainer?.plain) && (
        <Box
          component="section"
          aria-labelledby="bill-plain-title"
          sx={{ mb: 3, p: 2, borderRadius: 2, border: `1px solid ${colors.border}`, bgcolor: colors.cream, borderColor: colors.creamBorder }}
        >
          <Typography id="bill-plain-title" variant="h5" component="h2" gutterBottom>
            {m.bill.plainEnglish}
          </Typography>
          {explainer?.plain ? (
            <>
              <Typography dir="auto" lang={explainer.lang} sx={{ mb: 1 }}>
                {explainer.plain}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                {m.bill.plainNote}
              </Typography>
            </>
          ) : (
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.secondary' }}>
              <CircularProgress size={16} aria-hidden />
              <Typography variant="body2">{m.bill.plainLoading}</Typography>
            </Stack>
          )}
        </Box>
      )}

      <Typography variant="h5" component="h2" gutterBottom>
        {m.bill.officialSummary}
      </Typography>
      {bill.official_summary ? (
        <>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {m.bill.writtenByCrs}
            {(summaryNoteLabel || summaryNoteDate) && (
              <>
                {' ('}
                {summaryNoteLabel && <bdi>{summaryNoteLabel}</bdi>}
                {summaryNoteLabel && summaryNoteDate ? (dir === 'rtl' ? '\u060C \u200F' : ', ') : ''}
                {summaryNoteDate}
                {')'}
              </>
            )}
          </Typography>
          {summaryInEnglish && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontStyle: 'italic' }}>
              {translation?.summary_too_long ? m.bill.summaryTooLong : translation?.status === 'limit' ? m.bill.limitNote : m.bill.errorNote}
            </Typography>
          )}
          <Typography sx={{ whiteSpace: 'pre-line' }} dir="auto" lang={summaryText === bill.official_summary.text ? 'en' : lang}>
            {summaryText}
          </Typography>
        </>
      ) : (
        <Typography color="text.secondary">
          {m.bill.noSummary}
        </Typography>
      )}

      {explainer?.sides && (
        <Box component="section" aria-labelledby="bill-sides-title" sx={{ mt: 4 }}>
          <Typography id="bill-sides-title" variant="h5" component="h2" gutterBottom>
            {m.bill.sidesTitle}
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 1 }}>
            {[explainer.sides.supporters, explainer.sides.critics].map((side, i) => (
              <Box key={i} sx={{ p: 2, borderRadius: 2, border: `1px solid ${colors.border}`, bgcolor: '#FFFFFF' }}>
                <Typography dir="auto" lang={explainer.lang} sx={{ fontWeight: 'bold', mb: 1 }}>
                  {side.who}
                </Typography>
                <Box component="ul" sx={{ m: 0, ps: 2.5 }}>
                  {side.points.map((point, j) => (
                    <Typography component="li" dir="auto" lang={explainer.lang} key={j} sx={{ mb: 0.5 }}>
                      {point}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            {m.bill.sidesNote}{' '}
            {explainer.report && (
              <Link href={explainer.report.url} target="_blank" rel="noopener noreferrer">
                {m.bill.sidesLink} (<bdi>{explainer.report.citation}</bdi>)
              </Link>
            )}
          </Typography>
        </Box>
      )}

      {news.length > 0 && (
        <Box component="section" aria-labelledby="bill-news-title" sx={{ mt: 4 }}>
          <Typography id="bill-news-title" variant="h5" component="h2" gutterBottom>
            {m.news.inTheNews}
          </Typography>
          {lang !== DEFAULT_LANGUAGE && (
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              {m.news.englishNote}
            </Typography>
          )}
          <NewsList items={news} />
        </Box>
      )}

      {/* Where everything on this page comes from, so readers can check it. */}
      <Box
        component="section"
        aria-labelledby="bill-sources-title"
        sx={{ mt: 4, p: { xs: 2, md: 2.5 }, borderRadius: 2, border: '1px solid #EADFC4', backgroundColor: '#FFFDF8' }}
      >
        <Typography id="bill-sources-title" variant="h6" component="h2" sx={{ mb: 1 }}>
          {m.bill.sourcesTitle}
        </Typography>
        <Box component="ul" sx={{ pl: 2.5, my: 0, '& li': { mb: 0.75 } }}>
          <li>{m.bill.sourceData}</li>
          {bill.official_summary && <li>{m.bill.sourceSummary}</li>}
          <li>{m.bill.aiNote}</li>
        </Box>
        {bill.update_date && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            {m.bill.lastUpdated(formatDate(bill.update_date, m.locale))}
          </Typography>
        )}
        {officialUrl && (
          <Typography sx={{ mt: 1.5 }}>
            <Link href={officialUrl} target="_blank" rel="noopener noreferrer" sx={{ fontWeight: 600 }}>
              {m.bill.readFull}
            </Link>
          </Typography>
        )}
        <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
          <Typography variant="body2" color="text.secondary">
            {m.report.prompt}
          </Typography>
          <ReportButton billId={bill.id} />
        </Box>
      </Box>
    </Box>
  );
};

export default BillDetailPage;
