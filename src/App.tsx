import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HeroSection from './components/HeroSection';
import SolutionCharacteristics from './components/SolutionCharacteristics';
import EcosystemOverview from './components/EcosystemOverview';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import SolutionDetail from './pages/SolutionDetail';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import DataProtection from './pages/DataProtection';
import Resources from './pages/Resources';
import EnterpriseStructure from './pages/EnterpriseStructure';
import JourneyStrategy from './pages/JourneyStrategy';
import Contact from './pages/Contact';
import TeamMember from './pages/TeamMember';
import Careers from './pages/Careers';
import CareersApplication from './pages/CareersApplication';

// Home page component
const HomePage = () => (
  <>
    <NavigationBar />
    <HeroSection />
    <SolutionCharacteristics />
    <EcosystemOverview />
    <Footer />
  </>
);

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-dark via-primary-medium to-primary-950 text-white">
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solution/:id" element={<SolutionDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/data-protection" element={<DataProtection />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/enterprise-structure" element={<EnterpriseStructure />} />
          <Route path="/journey-strategy" element={<JourneyStrategy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team/:memberId" element={<TeamMember />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers-application" element={<CareersApplication />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;