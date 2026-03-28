import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaTwitter, FaLinkedin, FaHeart } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

export default function Footer() {
  const quickLinks = [
    { label: '🏠 Home', to: '/' },
    { label: '🧾 Schemes', to: '/schemes' },
    { label: '💼 Jobs', to: '/jobs' },
    { label: 'ℹ️ About', to: '/about' },
    { label: '📩 Contact', to: '/contact' },
  ];

  const states = ['Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Delhi'];

  return (
    <footer className="relative bg-surface-950 border-t border-white/10 mt-auto">
      {/* Gradient line at top */}
      <div className="h-[2px] bg-gradient-to-r from-brand-600 via-saffron-500 to-brand-600" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-xl shadow-lg shadow-brand-500/20">
                🇮🇳
              </div>
              <h3 className="text-xl font-display font-black text-white">JanSahayak <span className="gradient-text">AI</span></h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              AI-powered platform to help Indian citizens discover government schemes and job opportunities they're eligible for.
            </p>
            <div className="flex gap-3">
              {[FaGithub, FaTwitter, FaLinkedin, HiMail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-brand-500/50 transition-all duration-300">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-brand-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular States */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Popular States</h4>
            <ul className="space-y-2">
              {states.map(state => (
                <li key={state}>
                  <Link to={`/state/${state}`} className="text-gray-400 hover:text-saffron-400 transition-colors text-sm">
                    📍 {state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Disclaimer</h4>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-gray-400 text-xs leading-relaxed">
                ⚠️ This AI provides guidance only. All information should be verified from official government sources before taking action. We do not store personal data.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 JanSahayak AI  •  Made with <FaHeart className="inline text-red-500 mx-1" size={12} /> in India 🇮🇳
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
