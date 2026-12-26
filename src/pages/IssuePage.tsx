import { ReactNode, useEffect, useState } from 'react';
import { Link as RouterLink, useLocation, useParams } from 'react-router-dom';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  CircularProgress,
  Link,
  Paper,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ReportButton from '../components/ReportButton';
import StudyChecks from '../components/StudyChecks';
import { Claim, IssueData, IssueSource, fetchIssues, otherSources } from '../services/issues';
import { formatDate } from '../services/bills';
import { useI18n } from '../i18n/I18nContext';
import { DEFAULT_LANGUAGE } from '../i18n/languages';
import { colors } from '../theme';

const sectionSx = { p: { xs: 2.5, md: 4 }, mb: 3, scrollMarginTop: '80px' };
// Issue text is written in English, so it stays left to right in every language.
const english = { lang: 'en', dir: 'ltr' } as const;

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <Paper variant="outlined" component="section" id={id} aria-labelledby={`${id}-title`} sx={sectionSx}>
    <Typography variant="h5" component="h2" id={`${id}-title`} gutterBottom>
      {title}
    </Typography>
    {children}
  </Paper>
);

// Small source links after a statement. Studies jump to their card in the
// source library, which shows who paid and who checked it; everything else opens the source.
const Cites = ({ ids, sources }: { ids: string[]; sources: Record<string, IssueSource> }) => (
  <Box component="span" sx={{ fontSize: '0.8125rem', whiteSpace: 'normal' }}>
    {ids.map((id) => {
      const source = sources[id];
      if (!source) return null;
      const props =
        source.kind === 'study' ? { href: `#${id}` } : { href: source.url, target: '_blank', rel: 'noopener noreferrer' };
      return (
        <span key={id}>
          {' '}
          <Link {...props} title={source.title}>
            [{source.short}]
          </Link>
        </span>
      );
    })}
  </Box>
);

const IssuePage = () => {
  const { id } = useParams();
  const { hash } = useLocation();
  const { m, lang } = useI18n();
  const t = m.issues;
  const [data, setData] = useState<IssueData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchIssues()
      .then((loaded) => !cancelled && setData(loaded))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // Start at the top, or at the linked section once the page has loaded.
  useEffect(() => {
    if (!data) return;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [data, id, hash]);

  const back = (
    <Button component={RouterLink} to="/issues" startIcon={<ArrowBackIcon className="pe-flip-rtl" />} sx={{ color: colors.goldDark, mb: 1 }}>
      {t.all}
    </Button>
  );
  const issue = data?.issues.find((item) => item.id === id);

  if (!data || !issue) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
        {back}
        {error && <Alert severity="error">{t.error}</Alert>}
        {data && <Alert severity="info">{t.notFound}</Alert>}
        {!data && !error && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress aria-label={t.loading} />
          </Box>
        )}
      </Box>
    );
  }

  const sources = data.sources;
  const nav: [string, string][] = [
    ...(issue.today ? [['today', t.today] as [string, string]] : []),
    ['how', t.how],
    ['bills', t.bills],
    ['findings', t.findings],
    ['sides', t.sides],
    ['faq', t.faq],
    ['studies', t.studies],
  ];
  const points = (items: { title: string; text: string; cites: string[] }[]) =>
    items.map((item) => (
      <Box key={item.title} {...english} sx={{ mb: 2 }}>
        <Typography component="h3" sx={{ fontWeight: 600 }}>
          {item.title}
        </Typography>
        <Typography sx={{ lineHeight: 1.6 }}>
          {item.text}
          <Cites ids={item.cites} sources={sources} />
        </Typography>
      </Box>
    ));
  const side = (title: string, claims: Claim[]) => (
    <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: colors.page, border: `1px solid ${colors.border}` }}>
      <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
        {title}
      </Typography>
      {claims.map((claim) => (
        <Box key={claim.title} {...english} sx={{ mb: 2, '&:last-child': { mb: 0 } }}>
          <Typography sx={{ fontWeight: 600 }}>{claim.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {claim.who}
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
            {claim.text}
            <Cites ids={claim.cites} sources={sources} />
          </Typography>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      {back}
      <Typography variant="h4" component="h1" gutterBottom {...english}>
        {issue.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }} {...english}>
        {issue.summary}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {t.checked(formatDate(issue.checked, m.locale))}
        {lang !== DEFAULT_LANGUAGE && ` ${t.englishNote}`}
      </Typography>

      <Box
        component="section"
        aria-labelledby="short-title"
        sx={{ p: { xs: 2.5, md: 4 }, mb: 3, borderRadius: 3, bgcolor: colors.cream, border: `1px solid ${colors.creamBorder}` }}
      >
        <Typography variant="h5" component="h2" id="short-title" gutterBottom>
          {t.short}
        </Typography>
        <Box component="ul" {...english} sx={{ pl: 2.5, m: 0 }}>
          {issue.short.map((item) => (
            <Box component="li" key={item.text} sx={{ mb: 1.25, lineHeight: 1.6 }}>
              {item.text}
              <Cites ids={item.cites} sources={sources} />
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        component="nav"
        aria-label={t.onThisPage}
        sx={{
          mb: 3,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          '& a': {
            px: 1.75,
            py: 0.75,
            borderRadius: 999,
            fontSize: '0.9rem',
            fontWeight: 600,
            textDecoration: 'none',
            color: colors.goldDark,
            backgroundColor: colors.goldTint,
            border: `1px solid ${colors.creamBorder}`,
          },
          '& a:hover': { backgroundColor: '#F6E2BD' },
        }}
      >
        {nav.map(([anchor, label]) => (
          <Link key={anchor} href={`#${anchor}`}>
            {label}
          </Link>
        ))}
      </Box>

      {issue.today && (
        <Section id="today" title={t.today}>
          {points(issue.today)}
        </Section>
      )}

      <Section id="how" title={t.how}>
        {points(issue.how)}
      </Section>

      <Section id="bills" title={t.bills}>
        <Typography color="text.secondary" sx={{ mb: 1.5 }}>
          {t.billsNote}
        </Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
          {issue.bills.map((bill) => (
            <Box component="li" key={bill.id} sx={{ py: 1.25, borderTop: `1px solid ${colors.border}` }}>
              <Link component={RouterLink} to={`/legislation/${bill.id}`} sx={{ fontWeight: 600 }}>
                <bdi>
                  {bill.label}: {bill.title}
                </bdi>
              </Link>
            </Box>
          ))}
        </Box>
        <Link component={RouterLink} to={`/legislation?search=${encodeURIComponent(issue.bill_search)}`} sx={{ display: 'inline-block', mt: 1.5 }}>
          {t.moreBills}
        </Link>
      </Section>

      <Section id="findings" title={t.findings}>
        {issue.findings.map((group) => (
          <Box key={group.question} {...english} sx={{ mb: 3 }}>
            <Typography component="h3" sx={{ fontWeight: 600, mb: 0.5 }}>
              {group.question}
            </Typography>
            <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
              {group.items.map((item) => (
                <Box component="li" key={item.study} sx={{ mb: 0.75, lineHeight: 1.6 }}>
                  <Link href={`#${item.study}`} sx={{ fontWeight: 600 }}>
                    {sources[item.study].short}
                  </Link>
                  : {item.text}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
        <Box {...english} sx={{ p: 2.5, borderRadius: 2, bgcolor: colors.page, border: `1px solid ${colors.border}` }}>
          <Typography component="h3" sx={{ fontWeight: 600, mb: 0.5 }} lang={lang} dir="auto">
            {t.differ}
          </Typography>
          <Typography sx={{ lineHeight: 1.6 }}>
            {issue.differ.text}
            <Cites ids={issue.differ.cites} sources={sources} />
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mt: 1, mb: 0 }}>
            {issue.differ.points.map((point) => (
              <Box component="li" key={point} sx={{ mb: 0.5, lineHeight: 1.6 }}>
                {point}
              </Box>
            ))}
          </Box>
        </Box>
      </Section>

      <Section id="sides" title={t.sides}>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {t.sidesNote}
        </Typography>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {side(t.supporters, issue.sides.supporters)}
          {side(t.opponents, issue.sides.opponents)}
        </Box>
      </Section>

      <Section id="faq" title={t.faq}>
        {issue.faq.map((item) => (
          <Accordion key={item.q} variant="outlined" disableGutters>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="h3" sx={{ fontWeight: 600 }} {...english}>
                {item.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography sx={{ lineHeight: 1.6 }} {...english}>
                {item.a}
                <Cites ids={item.cites} sources={sources} />
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Section>

      <Section id="studies" title={t.studies}>
        <StudyChecks />
        <Typography color="text.secondary" sx={{ my: 2 }}>
          {t.studiesNote}
        </Typography>
        {issue.studies.map((studyId) => {
          const study = sources[studyId];
          return (
            <Box
              key={studyId}
              id={studyId}
              sx={{ p: 2.5, mb: 2, borderRadius: 2, border: `1px solid ${colors.border}`, scrollMarginTop: '80px', '&:target': { borderColor: colors.gold, bgcolor: colors.cream } }}
            >
              <Link href={study.url} target="_blank" rel="noopener noreferrer" {...english} sx={{ fontWeight: 600 }}>
                {study.title}
              </Link>
              <Typography variant="body2" color="text.secondary" {...english}>
                {study.authors}, {study.year}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.6 }}>
                <strong>{t.paidBy}</strong> <span {...english}>{study.funding}</span>
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                <strong>{t.checkedBy}</strong> <span {...english}>{study.review}</span>
              </Typography>
              {study.note && (
                <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                  <strong>{t.goodToKnow}</strong> <span {...english}>{study.note}</span>
                </Typography>
              )}
              <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                <strong>{t.found}</strong> <span {...english}>{study.finding}</span>
              </Typography>
            </Box>
          );
        })}
        <Typography component="h3" sx={{ fontWeight: 600, mt: 3, mb: 1 }}>
          {t.otherSources}
        </Typography>
        <Box component="ul" sx={{ pl: 2.5, m: 0 }}>
          {otherSources(issue).map((sourceId) => (
            <Box component="li" key={sourceId} sx={{ mb: 0.5 }}>
              <Link href={sources[sourceId].url} target="_blank" rel="noopener noreferrer" {...english}>
                {sources[sourceId].title}
              </Link>
            </Box>
          ))}
        </Box>
      </Section>

      <ReportButton />
    </Box>
  );
};

export default IssuePage;
