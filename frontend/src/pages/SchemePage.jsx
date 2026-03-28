import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChatFlow from '../components/ChatFlow';
import SchemeCard from '../components/SchemeCard';

export default function SchemePage({ language }) {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchedUser, setSearchedUser] = useState(null);

  const handleMatch = async (userData) => {
    setLoading(true);
    setSearchedUser(userData);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${apiUrl}/api/schemes/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await res.json();
      setSchemes(data);
    } catch (e) {
      console.error(e);
      alert("सर्वर में समस्या है। (Error finding schemes.)");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface-950 pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        {schemes.length === 0 && !loading && !searchedUser ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold text-brand-300 mb-4">
                🧾 Schemes
              </span>
              <h2 className="text-3xl font-display font-black text-white mb-2">
                {language === 'Hindi' ? 'योजनाएं खोजें' : 'Find Schemes'}
              </h2>
              <p className="text-gray-400">
                {language === 'Hindi' ? 'जानकारी दें और 1 मिनट में नतीजे पाएं' : 'Provide details and get results in 1 min'}
              </p>
            </div>
            <ChatFlow onSubmit={handleMatch} loading={loading} language={language} />
          </motion.div>
        ) : loading ? (
          <div className="text-center pt-32 animate-pulse flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-brand-500/30 border-t-brand-400 rounded-full animate-spin mb-6" />
            <h2 className="text-2xl font-display font-bold text-brand-400">
              🔍 {language === 'Hindi' ? 'आपकी योजनाएं खोजी जा रही हैं...' : 'Finding best schemes for you...'}
            </h2>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <button
              onClick={() => { setSchemes([]); setSearchedUser(null); }}
              className="btn-secondary py-3 text-sm flex items-center gap-2">
              ⬅️ {language === 'Hindi' ? 'नई खोज' : 'New Search'}
            </button>

            {schemes.length > 0 ? (
              <>
                <div className="glass-card p-6 text-center">
                  <h2 className="text-4xl font-display font-black gradient-text">
                    {schemes.length}
                  </h2>
                  <p className="text-gray-400 font-medium mt-1">
                    {language === 'Hindi' ? 'योजनाएं आपके लिए मिलीं' : 'Schemes matched for you'}
                  </p>
                </div>
                <div className="space-y-6">
                  {schemes.map((s, i) => (
                    <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                      <SchemeCard scheme={s} userProfile={searchedUser} language={language} />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="glass-card p-12 text-center">
                <div className="text-5xl mb-4">😔</div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">
                  {language === 'Hindi' ? 'कोई योजना नहीं मिली' : 'No schemes found'}
                </h2>
                <p className="text-gray-400">
                  {language === 'Hindi' ? 'कृपया अपनी जानकारी बदलकर पुनः प्रयास करें।' : 'Try changing your details and search again.'}
                </p>
              </div>
            )}

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-sm font-medium">
                ⚠️ {language === 'Hindi' ? 'यह AI केवल जानकारी देता है। कृपया आधिकारिक वेबसाइट से सत्यापन करें।' : 'Disclaimer: AI provides guidance only. Verify from official sources.'}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
