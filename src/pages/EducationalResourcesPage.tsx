import { Link as RouterLink } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Paper, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Plain-language guides for the Educational Resources section.
// Facts here are general civics; update them if the rules they describe change.

const BILL_STEPS = [
  {
    title: 'A member introduces the bill',
    text: 'Only a member of Congress can introduce a bill. The member who introduces it is the sponsor, and others who sign on are cosponsors. Bills that raise taxes must start in the House.',
  },
  {
    title: 'A committee reviews it',
    text: 'The bill is sent to the committee that covers its subject. The committee can hold hearings, change the text in a meeting called a markup, and vote to send it to the full chamber. Most bills never get past this step.',
  },
  {
    title: 'The full chamber votes',
    text: 'If the committee sends the bill on, the full House or Senate can debate it, change it and vote on it. In the Senate, ending debate on most bills takes 60 votes.',
  },
  {
    title: 'The other chamber does the same',
    text: 'A bill that passes one chamber goes to the other, which can pass it as is, change it, or ignore it.',
  },
  {
    title: 'Both chambers agree on one text',
    text: 'The House and Senate must pass exactly the same words. If their versions differ, they work it out by sending changes back and forth or through a conference committee.',
  },
  {
    title: 'The President acts',
    text: 'The President can sign the bill into law or veto it. Congress can override a veto with a two-thirds vote in both chambers. If the President does nothing for 10 days (not counting Sundays) while Congress is in session, the bill becomes law without a signature. If Congress has adjourned in that time, the bill dies, which is called a pocket veto.',
  },
];

const BRANCHES = [
  {
    name: 'Legislative branch',
    who: 'Congress: the Senate (100 senators, 2 per state, 6-year terms) and the House of Representatives (435 voting members elected by district, 2-year terms, plus 6 non-voting members).',
    does: 'Writes and passes laws, sets the federal budget, confirms many presidential nominees (Senate), and can impeach and remove federal officials.',
  },
  {
    name: 'Executive branch',
    who: 'The President, the Vice President, the Cabinet and federal agencies.',
    does: 'Carries out and enforces the laws, leads the military, makes treaties with the Senate’s approval, and can sign or veto bills. The Vice President also presides over the Senate and breaks tie votes there.',
  },
  {
    name: 'Judicial branch',
    who: 'The Supreme Court (9 justices appointed for life) and the lower federal courts.',
    does: 'Decides cases about federal law and the Constitution, and can strike down laws or actions that break the Constitution.',
  },
];

const BILL_TYPES = [
  { code: 'H.R. / S.', text: 'A bill that starts in the House (H.R.) or Senate (S.). If both chambers pass it and the President signs it, it becomes law.' },
  { code: 'H.J.Res. / S.J.Res.', text: 'A joint resolution. It works like a bill and can become law. It is also how Congress proposes amendments to the Constitution, which go to the states instead of the President.' },
  { code: 'H.Con.Res. / S.Con.Res.', text: 'A concurrent resolution. Both chambers pass it, but it does not go to the President and is not a law. It is used for things like the budget outline or joint rules.' },
  { code: 'H.Res. / S.Res.', text: 'A simple resolution. Only one chamber votes on it. It is used for that chamber’s own rules or to express an opinion.' },
];

const STATUSES = [
  { name: 'Introduced', text: 'The bill was filed and is waiting for action.' },
  { name: 'In Committee', text: 'A committee is reviewing the bill.' },
  { name: 'Passed House / Passed Senate', text: 'One chamber has passed the bill, and it now needs the other.' },
  { name: 'Sent to President', text: 'Both chambers passed the same text, and it is waiting for the President.' },
  { name: 'Became Law', text: 'The bill was signed, or became law without a signature or by a veto override.' },
  { name: 'Vetoed', text: 'The President rejected the bill. Congress can still try to override the veto.' },
];

const GLOSSARY = [
  { term: 'Amendment', text: 'A proposed change to a bill’s text, or a change to the Constitution.' },
  { term: 'Appropriations', text: 'Bills that set how much money federal programs can actually spend each year.' },
  { term: 'Authorization', text: 'A law that creates or continues a program and says how much it may be funded. The money itself comes from appropriations.' },
  { term: 'Cloture', text: 'A Senate vote to end debate. On most bills it takes 60 votes.' },
  { term: 'Committee', text: 'A smaller group of members that studies bills on one subject, like agriculture or armed services.' },
  { term: 'Congress (numbered)', text: 'Each Congress lasts two years. For example, the 119th Congress runs from January 2025 to January 2027. Bills that have not passed by the end of a Congress have to be introduced again.' },
  { term: 'Cosponsor', text: 'A member who formally supports a bill someone else introduced.' },
  { term: 'Filibuster', text: 'Using the Senate’s long debate rules to delay or block a vote.' },
  { term: 'Markup', text: 'The committee meeting where members change a bill’s text before voting on it.' },
  { term: 'Override', text: 'Passing a bill despite a veto, which takes a two-thirds vote in both chambers.' },
  { term: 'Pocket veto', text: 'When a bill dies because the President does not sign it and Congress has adjourned.' },
  { term: 'Public law', text: 'A bill that has become law. It gets a number like P.L. 119-1.' },
  { term: 'Quorum', text: 'The minimum number of members who must be present to do business.' },
  { term: 'Reconciliation', text: 'A budget process that lets some tax and spending bills pass the Senate with a simple majority and limited debate.' },
  { term: 'Sponsor', text: 'The member who introduces a bill.' },
  { term: 'Veto', text: 'The President’s rejection of a bill.' },
];

const FAQ = [
  {
    q: 'Who represents me in Congress?',
    a: (
      <>
        Every state has two senators and at least one representative. Enter your street address in Find your
        representatives on our <Link component={RouterLink} to="/">home page</Link> or{' '}
        <Link component={RouterLink} to="/elected-officials">Elected Officials</Link> page to see your representative
        and both senators.
      </>
    ),
  },
  {
    q: 'How do I contact my senators or representative?',
    a: (
      <>
        Each official’s page here lists their phone number and website when Congress.gov has them. The Senate also keeps a{' '}
        <Link href="https://www.senate.gov/senators/senators-contact.htm" target="_blank" rel="noopener noreferrer">contact list for every senator</Link>.
      </>
    ),
  },
  {
    q: 'Why do so many bills never move?',
    a: (
      <>
        Thousands of bills are introduced in each Congress, and only a small share become law.
        <Box component="ul" sx={{ mt: 1, mb: 0, pl: 3 }}>
          <li>Nearly every bill is sent to a committee, and committees choose which ones get hearings and votes, so most stop there.</li>
          <li>Some bills respond to an issue back home or a request from constituents.</li>
          <li>Some show where a member stands or put a priority on the record.</li>
          <li>Some build cosponsor support over time, often across several Congresses.</li>
          <li>Some are meant to be added later to a larger bill, like the annual defense bill or a spending bill.</li>
          <li>Some are companion bills: a matching version in the other chamber so both move together.</li>
        </Box>
      </>
    ),
  },
  {
    q: 'Where does this information come from?',
    a: 'Bill and member details come from the official Congress.gov API, run by the Library of Congress. Our copy refreshes every hour, so the newest actions can take a little while to appear.',
  },
  {
    q: 'Does Policy Explained take sides?',
    a: 'No. The goal is to explain what bills say and where they stand, not to tell you what to think about them.',
  },
];

const sectionSx = { p: { xs: 2.5, md: 4 }, mb: 3 };

function EducationalResources() {
  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        How Congress Works
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Short, plain-language guides to how federal laws are made and who makes them.
      </Typography>

      <Box
        component="nav"
        aria-label="On this page"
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
        <Link href="#how-a-bill-becomes-law">How a bill becomes law</Link>
        <Link href="#branches">The three branches</Link>
        <Link href="#bill-types">Types of bills</Link>
        <Link href="#statuses">What our statuses mean</Link>
        <Link href="#faq">FAQ</Link>
        <Link href="#glossary">Glossary</Link>
      </Box>

      <Paper variant="outlined" sx={sectionSx} id="how-a-bill-becomes-law">
        <Typography variant="h5" component="h2" gutterBottom>
          How a bill becomes law
        </Typography>
        <Box component="ol" sx={{ pl: 3, m: 0 }}>
          {BILL_STEPS.map((step) => (
            <Box component="li" key={step.title} sx={{ mb: 2 }}>
              <Typography component="span" sx={{ fontWeight: 'bold' }}>
                {step.title}.
              </Typography>{' '}
              {step.text}
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 1 }}>
          For the full details, see the{' '}
          <Link href="https://www.congress.gov/help/learn-about-the-legislative-process" target="_blank" rel="noopener noreferrer">
            legislative process guides on Congress.gov
          </Link>
          .
        </Typography>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="branches">
        <Typography variant="h5" component="h2" gutterBottom>
          The three branches of government
        </Typography>
        <Typography sx={{ mb: 2 }}>
          The Constitution splits federal power three ways so that each branch can check the others.
        </Typography>
        {BRANCHES.map((branch) => (
          <Box key={branch.name} sx={{ mb: 2 }}>
            <Typography variant="h6" component="h3">
              {branch.name}
            </Typography>
            <Typography>
              <strong>Who:</strong> {branch.who}
            </Typography>
            <Typography>
              <strong>What it does:</strong> {branch.does}
            </Typography>
          </Box>
        ))}
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="bill-types">
        <Typography variant="h5" component="h2" gutterBottom>
          Reading a bill number
        </Typography>
        <Typography sx={{ mb: 2 }}>
          The letters before a bill’s number tell you where it started and what kind of measure it is. HR 1234 is House bill number 1234.
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {BILL_TYPES.map((t) => (
            <Box key={t.code}>
              <dt>{t.code}</dt>
              <dd>{t.text}</dd>
            </Box>
          ))}
        </Box>
      </Paper>

      <Paper variant="outlined" sx={sectionSx} id="statuses">
        <Typography variant="h5" component="h2" gutterBottom>
          What the statuses on this site mean
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {STATUSES.map((s) => (
            <Box key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.text}</dd>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 1 }} color="text.secondary">
          We work these out from each bill’s latest official action, so a bill’s page on Congress.gov is the final word.
        </Typography>
      </Paper>

      <Box id="faq" sx={{ mb: 3 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Frequently asked questions
        </Typography>
        {FAQ.map((item) => (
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
          Glossary
        </Typography>
        <Box component="dl" sx={{ m: 0, '& dt': { fontWeight: 'bold', mt: 1 }, '& dd': { ml: 0, mb: 1 } }}>
          {GLOSSARY.map((g) => (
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
