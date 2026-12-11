import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// MVP Pages
import ComingSoon from './pages/ComingSoonPage';
import BillDetail from './pages/BillDetailPage';
import Dashboard from './pages/DashboardPage';
import ElectedOfficials from './pages/ElectedOfficialsPage';
import ErrorPage from './pages/error';
import Home from './pages/HomePage';
import LegislationList from './pages/LegislationListPage';
import Login from './pages/LoginPage';
import SearchResults from './pages/SearchResultsPage';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleDrawerToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Header
        handleDrawerToggle={handleDrawerToggle}
        onSearch={(query: string) => {
          console.log(`Searching for: ${query}`);
        }}
      />

      <Sidebar isOpen={isOpen} handleDrawerToggle={handleDrawerToggle} />
      <div style={{ marginTop: '64px', minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
        <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/elected-officials" element={<ElectedOfficials />} />
          {/* Map both routes so navigating to /legislation works directly */}
          <Route path="/legislation" element={<LegislationList />} />
          <Route path="/legislation-list" element={<LegislationList />} />
          <Route path="/legislation/:id" element={<BillDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/search" element={<SearchResults />} />

          {/* Planned sections (see README). Swap each for its real page as it's built. */}
          <Route path="/house-of-representatives" element={<ComingSoon title="House of Representatives" />} />
          <Route path="/senators" element={<ComingSoon title="Senators" />} />
          <Route path="/president" element={<ComingSoon title="Office of the President" />} />
          <Route path="/vice-president" element={<ComingSoon title="Office of the Vice President" />} />
          <Route path="/scotus" element={<ComingSoon title="Supreme Court" />} />
          <Route path="/educational-resources" element={<ComingSoon title="Educational Resources" />} />
          <Route path="/interactive-map" element={<ComingSoon title="Interactive Map" />} />

          <Route path="*" element={<ErrorPage />} />
        </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
