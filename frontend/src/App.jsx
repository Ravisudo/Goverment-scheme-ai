import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SchemePage from './pages/SchemePage';
import JobPage from './pages/JobPage';
import StatePage from './pages/StatePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import './App.css';

function App() {
  const [language, setLanguage] = useState('Hindi');

  return (
    <Router>
      <ScrollToTop />
      <div className="page-wrapper bg-surface-950 text-gray-100">
        <Navbar language={language} setLanguage={setLanguage} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage language={language} />} />
            <Route path="/schemes" element={<SchemePage language={language} />} />
            <Route path="/jobs" element={<JobPage language={language} />} />
            <Route path="/state/:stateName" element={<StatePage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route path="/contact" element={<ContactPage language={language} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
