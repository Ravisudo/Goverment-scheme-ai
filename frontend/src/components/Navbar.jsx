import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ language, setLanguage }) {
  const location = useLocation();

  const handleLangToggle = () => {
    setLanguage(language === 'Hindi' ? 'Hinglish' : 'Hindi');
  };

  // Do not show full navbar on pure landing page, maybe just logo
  const isLanding = location.pathname === '/';

  return (
    <header className="w-full bg-white border-b border-gray-200 p-4 shadow-sm flex flex-col sm:flex-row justify-between items-center sm:px-10 sticky top-0 z-50 transition-all gap-4">
      <div className="flex w-full sm:w-auto justify-between items-center">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <div className="bg-brand-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-sm">
              🇮🇳
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900">JanSahayak</h1>
          </Link>

          {isLanding && (
            <button 
              className="sm:hidden bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-xl font-bold flex items-center gap-2 transition-colors border border-gray-200 shadow-sm"
              onClick={handleLangToggle}
            >
              <span className="text-lg">🗣️</span>
              <span>{language === 'Hindi' ? 'A/' : 'अ/'}</span>
            </button>
          )}
      </div>

      {!isLanding && (
        <nav className="flex gap-2 sm:gap-6 items-center w-full sm:w-auto justify-between overflow-x-auto pb-1 sm:pb-0">
          <Link to="/" className={`font-bold px-4 py-2 rounded-xl transition-colors ${location.pathname === '/' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'}`}>🏠 Home</Link>
          <Link to="/schemes" className={`font-bold px-4 py-2 rounded-xl transition-colors ${location.pathname === '/schemes' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'}`}>🧾 योजनाएं</Link>
          <Link to="/jobs" className={`font-bold px-4 py-2 rounded-xl transition-colors ${location.pathname === '/jobs' ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'}`}>💼 नौकरियां</Link>
          
          <button 
            className="hidden sm:flex bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl font-bold items-center gap-2 transition-colors border border-gray-200 shadow-sm ml-2"
            onClick={handleLangToggle}
          >
            <span className="text-xl">🗣️</span>
            <span>{language === 'Hindi' ? 'A/अ' : 'अ/A'}</span>
          </button>
        </nav>
      )}

      {isLanding && (
        <button 
          className="hidden sm:flex bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl font-bold items-center gap-2 transition-colors border border-gray-200 shadow-sm"
          onClick={handleLangToggle}
        >
          <span className="text-xl">🗣️</span>
          <span>{language === 'Hindi' ? 'A/अ' : 'अ/A'}</span>
        </button>
      )}
    </header>
  );
}
