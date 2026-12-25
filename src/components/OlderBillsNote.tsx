import { Link } from '@mui/material';
import { useI18n } from '../i18n/I18nContext';
import { oldestKeptYear } from '../services/congress';

// Tells visitors which years the site covers and sends them to Congress.gov
// for anything older.
const OlderBillsNote = () => {
  const { m } = useI18n();
  const link = (
    <Link href="https://www.congress.gov/search" target="_blank" rel="noopener noreferrer">
      {m.legislation.olderBillsLink}
    </Link>
  );
  return <>{m.legislation.olderBills(String(oldestKeptYear()), link)}</>;
};

export default OlderBillsNote;
