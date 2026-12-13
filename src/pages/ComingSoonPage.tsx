import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

interface ComingSoonPageProps {
  title: 'interactiveMap';
}

// Placeholder for sections that are planned but not built yet,
// so menu links land somewhere friendly instead of the error page.
const ComingSoonPage = ({ title }: ComingSoonPageProps) => {
  const { m } = useI18n();
  return (
    <div style={{ padding: '20px' }}>
      <h1>{m.nav[title]}</h1>
      <p>{m.comingSoon.text}</p>
      <p>
        {m.comingSoon.meanwhile(<Link to="/legislation">{m.comingSoon.currentLegislation}</Link>)}
      </p>
    </div>
  );
};

export default ComingSoonPage;
