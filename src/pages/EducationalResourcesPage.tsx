import { Link as RouterLink } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Paper, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { ReactNode } from 'react';
import { useI18n } from '../i18n/I18nContext';

// Plain-language guides for the Educational Resources section.
// Facts here are general civics; update them if the rules they describe change.
// The words live in src/i18n (learn), so every language stays in step.

const sectionSx = { p: { xs: 2.5, md: 4 }, mb: 3 };

// Trusted sources: official addresses, checked by hand. The names and
// descriptions live in src/i18n (learn.sources).
type SourceKey = 'loc' | 'lawGuides' | 'congress' | 'crs' | 'cbo' | 'gao' | 'govinfo' | 'scotus' | 'factcheck' | 'ap' | 'nlp';
const SOURCE_URLS: Record<SourceKey, string> = {
  loc: 'https://www.loc.gov/',
  lawGuides: 'https://guides.loc.gov/law-library',
  congress: 'https://www.congress.gov/',
  crs: 'https://www.congress.gov/crs-products',
  cbo: 'https://www.cbo.gov/',
  gao: 'https://www.gao.gov/',
  govinfo: 'https://www.govinfo.gov/',
  scotus: 'https://www.supremecourt.gov/opinions/opinions.aspx',
  factcheck: 'https://www.factcheck.org/',
  ap: 'https://apnews.com/ap-fact-check',
  nlp: 'https://newslit.org/',
};
const GOV_SOURCES: SourceKey[] = ['loc', 'lawGuides', 'congress', 'crs', 'cbo', 'gao', 'govinfo', 'scotus'];
const CHECKER_SOURCES: SourceKey[] = ['factcheck', 'ap', 'nlp'];

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
} as const;

function EducationalResources() {
  const { m } = useI18n();
  const t = m.learn;
  const faq: { q: string; a: ReactNode }[] = [
    {
      q: t.faq.whoQ,
      a: t.faq.whoA(
        <Link component={RouterLink} to="/">{t.faq.homePage}</Link>,
        <Link component={RouterLink} to="/elected-officials">{t.faq.officialsPage}</Link>
      ),
    },
    {
      q: t.faq.contactQ,
      a: t.faq.contactA(
        <Link href="https://www.senate.gov/senators/senators-contact.htm" target="_blank" rel="noopener noreferrer">
          {t.faq.contactLink}
        </Link>
      ),
    },
    {
      q: t.faq.whyQ,
      a: (
        <>
          {t.faq.whyIntro}
          <Box component="ul" sx={{ mt: 1, mb: 0, pl: 3 }}>
            {t.faq.whyReasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </Box>
        </>
      ),
    },
    { q: t.faq.sourceQ, a: t.faq.sourceA },
    { q: t.faq.sidesQ, a: t.faq.sidesA },
    { q: t.faq.languageQ, a: t.faq.languageA },
  ];

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {t.intro}
      </Typography>

      <Box
        component="nav"
        aria-label={t.onThisPage}
        sx={{
          mb: 4,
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
            color: '#854F0B',
            backgroundColor: '#FBEFD9',
            border: '1px solid #EADFC4',
          },
          '& a:hover': { backgroundColor: '#F6E2BD' },
        }}
      >
        <Link href="#how-a-bill-becomes-law">{t.nav.steps}</Link>
        <Link href="#branches">{t.nav.branches}</Link>
        <Link href="#bill-types">{t.nav.types}</Link>
        <Link href="#statuses">{t.nav.statuses}</Link>
        <Link href="#check-a-claim">{t.nav.check}</Link>
        <Link href="#trusted-sources">{t.nav.sources}</Link>
        <Link href="#faq">{t.nav.faq}</Link>
        <Link href="#glossary">{t.nav.glossary}</Link>
      </Box>

      <Paper variant="outlined" sx={sectionSx} id="how-a-bill-becomes-law">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.stepsTitle}
        </Typography>
        <Box component="ol" sx={{ pl: 3, m: 0 }}>
          {t.steps.map((step) => (
            <Box component="li" key={step.title} sx={{ mb: 2 }}>
              <Typography component="span" sx={{ fontWeight: 'bold' }}>
                {step.title}.
              </Typography>{' '}
              {step.text}
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 1 }}>
          {t.fullDetails(
            <Link href="https://www.congress.gov/help/learn-about-the-legislative-process" target="_blank" rel="noopener noreferrer">
              {t.fullDetailsLink}
            </Link>
          )}
        </Typography>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="branches">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.branchesTitle}
        </Typography>
        <Typography sx={{ mb: 2 }}>
          {t.branchesIntro}
        </Typography>
        {t.branches.map((branch) => (
          <Box key={branch.name} sx={{ mb: 2 }}>
            <Typography variant="h6" component="h3">
              {branch.name}
            </Typography>
            <Typography>
              <strong>{t.who}</strong> {branch.who}
            </Typography>
            <Typography>
              <strong>{t.whatItDoes}</strong> {branch.does}
            </Typography>
          </Box>
        ))}
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="bill-types">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.typesTitle}
        </Typography>
        <Typography sx={{ mb: 2 }}>
          {t.typesIntro}
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {t.types.map((type) => (
            <Box key={type.code}>
              <dt>{type.code}</dt>
              <dd>{type.text}</dd>
            </Box>
          ))}
        </Box>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="statuses">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.statusesTitle}
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {t.statuses.map((s) => (
            <Box key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.text}</dd>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 1 }} color="text.secondary">
          {t.statusesNote}
        </Typography>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="check-a-claim">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.checkTitle}
        </Typography>
        <Typography sx={{ mb: 2 }}>
          {t.checkIntro}
        </Typography>
        <Box component="ol" sx={{ pl: 3, m: 0 }}>
          {t.checks.map((step) => (
            <Box component="li" key={step.title} sx={{ mb: 1.5 }}>
              <Typography component="span" sx={{ fontWeight: 'bold' }}>
                {step.title}.
              </Typography>{' '}
              {step.text}
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            mt: 2,
            p: 2,
            borderRadius: 2,
            backgroundColor: '#FBEFD9',
            borderLeft: '4px solid #BA7517',
          }}
        >
          <Typography>{t.checkWarning}</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          {t.methodsCredit}
        </Typography>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="trusted-sources">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.sourcesTitle}
        </Typography>
        <Typography sx={{ mb: 2 }}>
          {t.sourcesIntro}
        </Typography>
        {[
          { title: t.govTitle, keys: GOV_SOURCES },
          { title: t.checkersTitle, keys: CHECKER_SOURCES },
        ].map((group) => (
          <Box key={group.title} sx={{ mb: 2 }}>
            <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
              {group.title}
            </Typography>
            <Box
              component="ul"
              sx={{
                listStyle: 'none',
                p: 0,
                m: 0,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 1.5,
              }}
            >
              {group.keys.map((key) => (
                <Box
                  component="li"
                  key={key}
                  sx={{ p: 2, borderRadius: 2, border: '1px solid #EADFC4', backgroundColor: '#FFFDF8' }}
                >
                  <Link
                    href={SOURCE_URLS[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 0.5 }}
                  >
                    {t.sources[key].name}
                    <OpenInNewIcon sx={{ fontSize: '1rem' }} aria-hidden="true" />
                    <Box component="span" sx={visuallyHidden}>{t.newTab}</Box>
                  </Link>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {t.sources[key].text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
        <Typography color="text.secondary">
          {t.sourcesNote}
        </Typography>
      </Paper>

      <Box id="faq" sx={{ mb: 3 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          {t.faqTitle}
        </Typography>
        {faq.filter((item) => item.q).map((item) => (
          <Accordion key={item.q} disableGutters variant="outlined">
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography component="h3" sx={{ fontWeight: 'bold' }}>
                {item.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">{item.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Paper variant="outlined" sx={sectionSx} id="glossary">
        <Typography variant="h5" component="h2" gutterBottom>
          {t.glossaryTitle}
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {t.glossary.map((g) => (
            <Box key={g.term}>
              <dt>{g.term}</dt>
              <dd>{g.text}</dd>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default EducationalResources;
