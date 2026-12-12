import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
  title: string;
}

// Placeholder for sections that are planned but not built yet,
// so menu links land somewhere friendly instead of the error page.
const ComingSoonPage = ({ title }: ComingSoonPageProps) => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>{title}</h1>
      <p>This section is coming soon.</p>
      <p>
        In the meantime, you can browse <Link to="/legislation">current legislation</Link>.
      </p>
    </div>
  );
};

export default ComingSoonPage;
