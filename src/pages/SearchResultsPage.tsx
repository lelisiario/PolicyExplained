import { Navigate, useSearchParams } from 'react-router-dom';

// Site search currently covers bills, so send searches to the Legislation page
// with the words already filled in. Officials can be added here later.
const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('query') || '').trim();
  return <Navigate to={query ? `/legislation?search=${encodeURIComponent(query)}` : '/legislation'} replace />;
};

export default SearchResultsPage;
