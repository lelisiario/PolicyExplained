import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

const ErrorPage = () => {
  const { m } = useI18n();
  return (
    <div style={{ padding: '20px' }}>
      <h1>{m.notFound.title}</h1>
      <p>{m.notFound.text}</p>
      <p>
        <Link to="/">{m.notFound.home}</Link>
      </p>
    </div>
  );
};

export default ErrorPage;
