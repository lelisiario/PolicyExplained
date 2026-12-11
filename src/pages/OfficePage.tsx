import { Box, Link, Typography } from '@mui/material';

type Office = 'president' | 'vice-president' | 'scotus';

// Plain explanations of each office, with a link to its official site for
// who holds it today. Names aren't hard-coded here so they never go stale.
const OFFICES: Record<Office, { title: string; paragraphs: string[]; linkLabel: string; linkUrl: string }> = {
  president: {
    title: 'Office of the President',
    paragraphs: [
      'The President leads the executive branch, which carries out the laws Congress passes. The President is elected every four years and can serve two terms.',
      'When Congress passes a bill, the President can sign it into law or veto it. Congress can override a veto with a two-thirds vote in both the House and the Senate.',
      'The President also commands the armed forces, makes treaties with the Senate\'s approval, and nominates federal judges, Supreme Court justices and cabinet members.',
    ],
    linkLabel: 'See the current administration at WhiteHouse.gov',
    linkUrl: 'https://www.whitehouse.gov/',
  },
  'vice-president': {
    title: 'Office of the Vice President',
    paragraphs: [
      'The Vice President is elected on the same ticket as the President and is first in line to take over if the President can no longer serve.',
      'The Vice President is also President of the Senate. They don\'t vote on most bills, but they cast the deciding vote when the Senate is tied 50 to 50.',
    ],
    linkLabel: 'See the current administration at WhiteHouse.gov',
    linkUrl: 'https://www.whitehouse.gov/',
  },
  scotus: {
    title: 'Supreme Court',
    paragraphs: [
      'The Supreme Court is the highest court in the country. It has nine justices: one Chief Justice and eight Associate Justices.',
      'Justices are nominated by the President and confirmed by the Senate, and they can serve for life.',
      'The Court decides whether laws and government actions follow the Constitution. Its rulings apply nationwide and can only be changed by a later ruling or a constitutional amendment.',
    ],
    linkLabel: 'See the current justices at SupremeCourt.gov',
    linkUrl: 'https://www.supremecourt.gov/',
  },
};

const OfficePage = ({ office }: { office: Office }) => {
  const info = OFFICES[office];
  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {info.title}
      </Typography>
      {info.paragraphs.map((p) => (
        <Typography key={p} sx={{ mb: 2 }}>
          {p}
        </Typography>
      ))}
      <Link href={info.linkUrl} target="_blank" rel="noopener noreferrer">
        {info.linkLabel}
      </Link>
    </Box>
  );
};

export default OfficePage;
