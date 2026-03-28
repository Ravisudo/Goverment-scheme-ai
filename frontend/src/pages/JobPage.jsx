import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import JobFilter from '../components/JobFilter';
import JobCard from '../components/JobCard';

export default function JobPage({ language }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchedUser, setSearchedUser] = useState(null);
  const location = useLocation();
  const prefill = location.state?.prefill;

  const handleMatch = async (userData) => {
    setLoading(true);
    setSearchedUser(userData);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${apiUrl}/api/jobs/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await res.json();
      setJobs(data);
    } catch (e) {
      console.error(e);
      alert("सर्वर में समस्या है। (Error finding jobs.)");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface-950 pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        {jobs.length === 0 && !loading && !searchedUser ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 bg-saffron-500/10 backdrop-blur-sm border border-saffron-500/20 px-4 py-1.5 rounded-full text-sm font-bold text-saffron-400 mb-4">
                💼 Jobs
              </span>
              <h2 className="text-3xl font-display font-black text-white mb-2">
                {language === 'Hindi' ? 'सरकारी नौकरियां खोजें' : 'Find Govt Jobs'}
              </h2>
              <p className="text-gray-400">
                {language === 'Hindi' ? 'अपनी पढ़ाई बताएं और अवसर जानें' : 'Enter your qualification to find opportunities'}
              </p>
            </div>
            <JobFilter onSubmit={handleMatch} language={language} prefill={prefill} />
          </motion.div>
        ) : loading ? (
          <div className="text-center pt-32 animate-pulse flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-saffron-500/30 border-t-saffron-400 rounded-full animate-spin mb-6" />
            <h2 className="text-2xl font-display font-bold text-saffron-400">
              🔍 {language === 'Hindi' ? 'आपकी नौकरियां खोजी जा रही हैं...' : 'Finding best jobs for you...'}
            </h2>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <button
              onClick={() => { setJobs([]); setSearchedUser(null); }}
              className="btn-secondary py-3 text-sm flex items-center gap-2">
              ⬅️ {language === 'Hindi' ? 'नई खोज' : 'New Search'}
            </button>

            {jobs.length > 0 ? (
              <>
                <div className="glass-card p-6 text-center">
                  <h2 className="text-4xl font-display font-black bg-gradient-to-r from-saffron-400 to-saffron-300 bg-clip-text text-transparent">
                    {jobs.length}
                  </h2>
                  <p className="text-gray-400 font-medium mt-1">
                    {language === 'Hindi' ? 'नौकरियां आपके लिए मिलीं' : 'Jobs matched for you'}
                  </p>
                </div>
                <div className="space-y-6">
                  {jobs.map((j, i) => (
                    <motion.div key={j.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                      <JobCard job={j} userProfile={searchedUser} language={language} />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="glass-card p-12 text-center">
                <div className="text-5xl mb-4">😔</div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">
                  {language === 'Hindi' ? 'कोई नौकरी नहीं मिली' : 'No jobs found'}
                </h2>
                <p className="text-gray-400">
                  {language === 'Hindi' ? 'शायद आपकी योग्यता के अनुसार अभी कोई अवसर नहीं है।' : 'Try changing your details and search again.'}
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
