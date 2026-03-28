import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ language, setLanguage }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLangToggle = () => {
    setLanguage(language === 'Hindi' ? 'Hinglish' : 'Hindi');
  };

  const navLinks = [
    { path: '/', label: '🏠 Home', labelEn: '🏠 Home' },
    { path: '/schemes', label: '🧾 योजनाएं', labelEn: '🧾 Schemes' },
    { path: '/jobs', label: '💼 नौकरियां', labelEn: '💼 Jobs' },
    { path: '/about', label: 'ℹ️ About', labelEn: 'ℹ️ About' },
    { path: '/contact', label: '📩 Contact', labelEn: '📩 Contact' },
  ];

  return (
    <header className={`w-full fixed top-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-surface-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-lg shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow duration-300">
            🇮🇳
          </div>
          <span className="text-lg font-display font-black text-white tracking-tight">
            JanSahayak <span className="gradient-text">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                location.pathname === link.path
                  ? 'text-brand-400 bg-brand-500/10 active'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {language === 'Hindi' ? link.label : link.labelEn}
            </Link>
          ))}

          <button
            onClick={handleLangToggle}
            className="ml-2 px-3 py-1.5 rounded-xl text-sm font-bold bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-brand-500/50 hover:text-white transition-all duration-300 flex items-center gap-1.5"
          >
            🗣️ {language === 'Hindi' ? 'A/अ' : 'अ/A'}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={handleLangToggle}
            className="px-2.5 py-1.5 rounded-xl text-sm font-bold bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition-all"
          >
            🗣️ {language === 'Hindi' ? 'A' : 'अ'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition-all"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-surface-900/95 backdrop-blur-xl border-b border-white/10 shadow-xl"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-brand-400 bg-brand-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {language === 'Hindi' ? link.label : link.labelEn}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
