import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AssistantChat from './components/AssistantChat';

// MVP Pages
import About from './pages/AboutPage';
import ComingSoon from './pages/ComingSoonPage';
import BillDetail from './pages/BillDetailPage';
import Dashboard from './pages/DashboardPage';
import ElectedOfficials from './pages/ElectedOfficialsPage';
import EducationalResources from './pages/EducationalResourcesPage';
import ErrorPage from './pages/error';
import Home from './pages/HomePage';
import IssuePage from './pages/IssuePage';
import Issues from './pages/IssuesPage';
import News from './pages/NewsPage';
import LegislationList from './pages/LegislationListPage';
import Login from './pages/LoginPage';
import MemberDetail from './pages/MemberDetailPage';
import Members from './pages/MembersPage';
import Office from './pages/OfficePage';
import Report from './pages/ReportPage';
import Privacy from './pages/PrivacyPage';
import SearchResults from './pages/SearchResultsPage';
import Usage from './pages/UsagePage';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleDrawerToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Header handleDrawerToggle={handleDrawerToggle} />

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
          <Route path="/issues" element={<Issues />} />
          <Route path="/issues/:id" element={<IssuePage />} />
          <Route path="/news" element={<News />} />
          <Route path="/login" element={<Login />} />
          <Route path="/search" element={<SearchResults />} />
          {/* Owner-only, not linked anywhere. */}
          <Route path="/usage" element={<Usage />} />

          {/* Planned sections (see README). Swap each for its real page as it's built. */}
          <Route path="/house-of-representatives" element={<Members key="House" chamber="House" />} />
          <Route path="/senators" element={<Members key="Senate" chamber="Senate" />} />
          <Route path="/members/:id" element={<MemberDetail />} />
          <Route path="/president" element={<Office office="president" />} />
          <Route path="/vice-president" element={<Office office="vice-president" />} />
          <Route path="/scotus" element={<Office office="scotus" />} />
          <Route path="/educational-resources" element={<EducationalResources />} />
          <Route path="/about" element={<About />} />
          <Route path="/report" element={<Report />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/interactive-map" element={<ComingSoon title="interactiveMap" />} />

          <Route path="*" element={<ErrorPage />} />
        </Routes>
        </main>
        <Footer />
      </div>
      <AssistantChat />
    </>
  );
}

export default App;
