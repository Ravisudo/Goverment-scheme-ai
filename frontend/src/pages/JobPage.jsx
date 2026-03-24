import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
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
      alert("सर्वर में समस्या है। (Error finding jobs. Ensure backend is running.)");
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-3xl p-4 sm:p-6 mx-auto mt-4 flex-1">
      {jobs.length === 0 && !loading && !searchedUser ? (
        <div className="animate-fade-in-up">
            <div className="mb-6 text-center">
               <h2 className="text-3xl font-black text-gray-800">
                  {language === 'Hindi' ? 'सरकारी नौकरियां खोजें' : 'Find Govt Jobs'}
               </h2>
               <p className="text-gray-500 font-medium mt-1">
                  {language === 'Hindi' ? 'अपनी पढ़ाई बताएं और अवसर जानें' : 'Enter your qualification to find opportunities'}
               </p>
            </div>
            <JobFilter onSubmit={handleMatch} language={language} />
        </div>
      ) : loading ? (
          <div className="text-center mt-32 animate-pulse flex flex-col items-center">
            <div className="w-20 h-20 border-8 border-[#ffcc99] border-t-[#ff9933] rounded-full animate-spin mb-6 shadow-sm"></div>
            <h2 className="text-3xl font-extrabold text-[#cc7a29] drop-shadow-sm">
              🔍 {language === 'Hindi' ? 'आपकी नौकरियां खोजी जा रही हैं...' : 'Finding best jobs for you...'}
            </h2>
          </div>
      ) : (
        <div className="space-y-8 animate-fade-in-up">
          <button 
            onClick={() => {setJobs([]); setSearchedUser(null);}} 
            className="bg-white text-[#cc7a29] border-2 border-[#ffcc99] font-bold py-4 px-6 rounded-2xl shadow-sm hover:bg-[#fff5e6] transition duration-200 text-xl w-full sm:w-auto mx-auto flex items-center justify-center gap-2"
          >
            ⬅️ {language === 'Hindi' ? 'नई खोज (New Search)' : 'New Search'}
          </button>
          
          {jobs.length > 0 ? (
            <>
              <div className="bg-[#fff5e6] border-2 border-[#ffcc99] p-6 rounded-3xl text-center shadow-sm">
                  <h2 className="text-4xl font-black text-[#cc7a29] drop-shadow-sm">
                    {jobs.length} {language === 'Hindi' ? 'नौकरियां' : 'Jobs'}
                  </h2>
                  <p className="text-2xl font-bold text-[#e68a2e] mt-2">{language === 'Hindi' ? 'आपके लिए (Matched for you)' : 'Matched for you'}</p>
              </div>
              <div className="space-y-8">
                {jobs.map(j => <JobCard key={j.id} job={j} userProfile={searchedUser} language={language} />)}
              </div>
            </>
          ) : (
            <div className="text-center mt-20 p-8 bg-red-50 rounded-3xl border-2 border-red-200 shadow-sm">
                <div className="text-6xl mb-4">😔</div>
                <h2 className="text-3xl font-extrabold text-red-700 mb-3">{language === 'Hindi' ? 'कोई नौकरी नहीं मिली' : 'No jobs found'}</h2>
                <p className="text-xl text-red-600 font-medium">{language === 'Hindi' ? 'शायद आपकी योग्यता या आयु के अनुसार अभी कोई अवसर उपलब्ध नहीं है।' : 'Try changing your details and search again.'}</p>
            </div>
          )}
          
          <div className="mt-12 p-6 bg-gray-100 rounded-2xl text-center border border-gray-200">
              <p className="text-gray-600 font-bold text-lg">
                ⚠️ {language === 'Hindi' ? 'यह AI केवल जानकारी देता है। कृपया आधिकारिक सरकारी वेबसाइट से सत्यापन करें।' : 'Disclaimer: This AI provides guidance only. Verify from official gov sources.'}
              </p>
          </div>
        </div>
      )}
    </div>
  );
}
