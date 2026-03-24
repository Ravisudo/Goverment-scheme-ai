import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JobCard from '../components/JobCard';
import SchemeCard from '../components/SchemeCard';

export default function StatePage({ language }) {
  const { stateName } = useParams();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  // A basic empty profile so the AI explainer doesn't break if a user clicks Explain Simply
  const guestProfile = { "age": 25, "income": 0, "state": stateName, "category": "General", "qualification": "12th", "occupation": "job_seeker", "user_type": "job_seeker" };

  useEffect(() => {
    const fetchStateData = async () => {
      try {
        setLoading(true);
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
        // Fetch all jobs and schemes, then filter locally for simplicity in this MVP
        const [jobsRes, schemesRes] = await Promise.all([
          fetch(`${apiUrl}/api/jobs/`),
          fetch(`${apiUrl}/api/schemes/`)
        ]);
        
        let allJobs = await jobsRes.json();
        let allSchemes = await schemesRes.json();
        
        // Filter Jobs by state or All India
        const filteredJobs = allJobs.filter(j => {
          if (!j.location) return false;
          const loc = j.location.toLowerCase();
          const target = stateName.toLowerCase();
          return loc.includes(target) || loc.includes('all india');
        });
        
        // Filter Schemes by state rules or all
        const filteredSchemes = allSchemes.filter(s => {
          if (!s.eligibility_rules || !s.eligibility_rules.state) return true; // defaults to all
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

  return (
    <div className="w-full flex-1 p-4 sm:p-6 relative bg-gradient-to-b from-brand-50 to-white animate-fade-in">
      <div className="max-w-6xl mx-auto pt-6">
        
        <button onClick={() => navigate(-1)} className="mb-6 font-bold text-brand-600 hover:text-brand-800 transition flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-brand-100 active:scale-95">
           🔙 {language === 'Hindi' ? "वापस जाएँ" : "Go Back"}
        </button>
        
        <div className="bg-gradient-to-r from-brand-600 to-teal-500 rounded-[2rem] p-8 sm:p-12 shadow-2xl mb-12 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
             <div className="text-center md:text-left">
                 <h1 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-md">
                    📍 {language === 'Hindi' ? `${stateName} के अवसर` : `Opportunities in ${stateName}`}
                 </h1>
                 <p className="text-xl md:text-2xl opacity-90 font-medium max-w-2xl">
                    {language === 'Hindi' 
                      ? "आपके राज्य और पूरे भारत के लिए उपलब्ध सभी सरकारी योजनाएं और नौकरियां एक साथ देखें।"
                      : "View all Government Schemes and Jobs available for your state and All India in one place."}
                 </p>
             </div>
             
             <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl p-6 text-center shadow-lg min-w-48 hidden md:block">
                 <div className="text-5xl font-black mb-1">{jobs.length + schemes.length}</div>
                 <div className="font-bold text-lg opacity-90">Total Available</div>
             </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 animate-pulse">
            <div className="text-6xl mb-4">⌛</div>
            <h2 className="text-3xl font-bold text-brand-600">Loading State Data...</h2>
          </div>
        ) : (
          <div className="space-y-16 pb-12">
            
            {/* SCHEMES SECTION */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-brand-500 pb-2">
                    🧾 {language === 'Hindi' ? 'सरकारी योजनाएं' : 'Govt Schemes'}
                  </h2>
                  <span className="bg-brand-100 text-brand-800 font-black text-xl px-4 py-1 rounded-full shadow-sm">
                    {schemes.length}
                  </span>
              </div>
              
              {schemes.length === 0 ? (
                <div className="bg-white p-12 rounded-[2rem] text-center border-2 border-dashed border-gray-300 shadow-sm">
                   <p className="text-2xl text-gray-500 font-bold">😔 {language === 'Hindi' ? 'कोई योजना नहीं मिली' : 'No schemes found.'}</p>
                </div>
              ) : (
                <div className="grid lg:grid-cols-2 gap-8">
                  {schemes.map(scheme => (
                    <SchemeCard key={scheme.id} scheme={scheme} language={language} userProfile={guestProfile} />
                  ))}
                </div>
              )}
            </section>

            {/* JOBS SECTION */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 border-b-4 border-[#ff9933] pb-2">
                    💼 {language === 'Hindi' ? 'सरकारी नौकरियां' : 'Govt Jobs'}
                  </h2>
                  <span className="bg-[#fff0e6] text-[#cc7a29] font-black text-xl px-4 py-1 rounded-full shadow-sm">
                    {jobs.length}
                  </span>
              </div>
              
              {jobs.length === 0 ? (
                <div className="bg-white p-12 rounded-[2rem] text-center border-2 border-dashed border-gray-300 shadow-sm">
                   <p className="text-2xl text-gray-500 font-bold">😔 {language === 'Hindi' ? 'कोई नौकरी नहीं मिली' : 'No jobs found.'}</p>
                </div>
              ) : (
                <div className="grid lg:grid-cols-2 gap-8">
                  {jobs.map(job => (
                    <JobCard key={job.id} job={job} language={language} userProfile={guestProfile} />
                  ))}
                </div>
              )}
            </section>
            
          </div>
        )}
      </div>
    </div>
  );
}
