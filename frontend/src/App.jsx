import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import SchemePage from './pages/SchemePage';
import JobPage from './pages/JobPage';
import StatePage from './pages/StatePage';

function App() {
  const [language, setLanguage] = useState('Hindi');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
        <Navbar language={language} setLanguage={setLanguage} />
        <main className="w-full flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<LandingPage language={language} />} />
            <Route path="/schemes" element={<SchemePage language={language} />} />
            <Route path="/jobs" element={<JobPage language={language} />} />
            <Route path="/state/:stateName" element={<StatePage language={language} />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;
