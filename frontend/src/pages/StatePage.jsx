import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import JobCard from '../components/JobCard';
import SchemeCard from '../components/SchemeCard';

export default function StatePage({ language }) {
  const { stateName } = useParams();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('schemes');

  const guestProfile = { age: 25, income: 0, state: stateName, category: "General", qualification: "12th", occupation: "job_seeker", user_type: "job_seeker" };

  useEffect(() => {
    const fetchStateData = async () => {
      try {
        setLoading(true);
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
        const [jobsRes, schemesRes] = await Promise.all([
          fetch(`${apiUrl}/api/jobs/`),
          fetch(`${apiUrl}/api/schemes/`)
        ]);

        let allJobs = await jobsRes.json();
        let allSchemes = await schemesRes.json();

        const filteredJobs = allJobs.filter(j => {
          if (!j.location) return false;
          const loc = j.location.toLowerCase();
          const target = stateName.toLowerCase();
          return loc.includes(target) || loc.includes('all india');
        });

        const filteredSchemes = allSchemes.filter(s => {
          if (!s.eligibility_rules || !s.eligibility_rules.state) return true;
          const states = s.eligibility_rules.state.map(x => x.toLowerCase());
          return states.includes('all') || states.includes(stateName.toLowerCase());
        });

        setJobs(filteredJobs);
        setSchemes(filteredSchemes);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStateData();
  }, [stateName]);

  const total = jobs.length + schemes.length;

  return (
    <div className="min-h-screen bg-surface-950 pt-20 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button onClick={() => navigate(-1)}
          className="mb-6 font-bold text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl active:scale-95">
          🔙 {language === 'Hindi' ? "वापस जाएँ" : "Go Back"}
        </button>

        {/* State Header Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden mb-10">
          <div className="animated-gradient-bg p-8 sm:p-12">
            <div className="mesh-overlay" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
              <div className="text-center md:text-left">
                <h1 className="text-3xl md:text-4xl font-display font-black text-white mb-3">
                  📍 {language === 'Hindi' ? `${stateName} के अवसर` : `Opportunities in ${stateName}`}
                </h1>
                <p className="text-gray-300 text-base max-w-xl">
                  {language === 'Hindi'
                    ? "आपके राज्य और पूरे भारत के लिए उपलब्ध सभी योजनाएं और नौकरियां देखें।"
                    : "View all Government Schemes and Jobs for your state and All India."}
                </p>
              </div>
              <div className="glass-card-light p-5 text-center min-w-[120px]">
                <div className="text-4xl font-display font-black text-white">{total}</div>
                <div className="text-sm text-gray-300 font-medium">Total</div>
              </div>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="text-center py-20 animate-pulse">
            <div className="w-16 h-16 border-4 border-brand-500/30 border-t-brand-400 rounded-full animate-spin mx-auto mb-6" />
            <h2 className="text-xl font-display font-bold text-brand-400">Loading State Data...</h2>
          </div>
        ) : (
          <>
            {/* Tab Toggle */}
            <div className="flex gap-1 bg-white/5 border border-white/10 rounded-xl p-1 mb-8 max-w-md mx-auto">
              <button onClick={() => setActiveTab('schemes')}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                  activeTab === 'schemes' ? 'bg-brand-500/20 text-brand-400 shadow-sm' : 'text-gray-400 hover:text-white'
                }`}>
                🧾 {language === 'Hindi' ? 'योजनाएं' : 'Schemes'} ({schemes.length})
              </button>
              <button onClick={() => setActiveTab('jobs')}
                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                  activeTab === 'jobs' ? 'bg-saffron-500/20 text-saffron-400 shadow-sm' : 'text-gray-400 hover:text-white'
                }`}>
                💼 {language === 'Hindi' ? 'नौकरियां' : 'Jobs'} ({jobs.length})
              </button>
            </div>

            {/* Schemes Tab */}
            {activeTab === 'schemes' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                {schemes.length === 0 ? (
                  <div className="glass-card p-12 text-center">
                    <p className="text-gray-400 font-bold">😔 {language === 'Hindi' ? 'कोई योजना नहीं मिली' : 'No schemes found.'}</p>
                  </div>
                ) : (
                  <div className="grid lg:grid-cols-2 gap-6">
                    {schemes.map((scheme, i) => (
                      <motion.div key={scheme.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                        <SchemeCard scheme={scheme} language={language} userProfile={guestProfile} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'jobs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                {jobs.length === 0 ? (
                  <div className="glass-card p-12 text-center">
                    <p className="text-gray-400 font-bold">😔 {language === 'Hindi' ? 'कोई नौकरी नहीं मिली' : 'No jobs found.'}</p>
                  </div>
                ) : (
                  <div className="grid lg:grid-cols-2 gap-6">
                    {jobs.map((job, i) => (
                      <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                        <JobCard job={job} language={language} userProfile={guestProfile} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
