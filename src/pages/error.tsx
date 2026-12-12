import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Page not found</h1>
      <p>We couldn't find that page.</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </div>
  );
};

export default ErrorPage;
