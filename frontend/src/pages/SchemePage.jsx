import React, { useState } from 'react';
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
      alert("सर्वर में समस्या है। (Error finding schemes. Ensure backend is running.)");
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-3xl p-4 sm:p-6 mx-auto mt-4 flex-1">
      {schemes.length === 0 && !loading && !searchedUser ? (
        <div className="animate-fade-in-up">
            <div className="mb-6 text-center">
               <h2 className="text-3xl font-black text-gray-800">
                  {language === 'Hindi' ? 'योजनाएं खोजें' : 'Find Schemes'}
               </h2>
               <p className="text-gray-500 font-medium">
                  {language === 'Hindi' ? 'जानकारी दें और 1 मिनट में नतीजे पाएं' : 'Provide details and get results in 1 min'}
               </p>
            </div>
            <ChatFlow onSubmit={handleMatch} loading={loading} language={language} />
        </div>
      ) : loading ? (
          <div className="text-center mt-32 animate-pulse flex flex-col items-center">
            <div className="w-20 h-20 border-8 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-6 shadow-sm"></div>
            <h2 className="text-3xl font-extrabold text-brand-700 drop-shadow-sm">
              🔍 {language === 'Hindi' ? 'आपकी योजनाएं खोजी जा रही हैं...' : 'Finding best schemes for you...'}
            </h2>
          </div>
      ) : (
        <div className="space-y-8 animate-fade-in-up">
          <button 
            onClick={() => {setSchemes([]); setSearchedUser(null);}} 
            className="bg-white text-brand-700 border-2 border-brand-200 font-bold py-4 px-6 rounded-2xl shadow-sm hover:bg-brand-50 transition duration-200 text-xl w-full sm:w-auto mx-auto flex items-center justify-center gap-2"
          >
            ⬅️ {language === 'Hindi' ? 'नई खोज (New Search)' : 'New Search'}
          </button>
          
          {schemes.length > 0 ? (
            <>
              <div className="bg-brand-50 border-2 border-brand-200 p-6 rounded-3xl text-center shadow-sm">
                  <h2 className="text-4xl font-black text-brand-800 drop-shadow-sm">
                    {schemes.length} {language === 'Hindi' ? 'योजनाएं' : 'Schemes'}
                  </h2>
                  <p className="text-2xl font-bold text-brand-600 mt-2">{language === 'Hindi' ? 'आपके लिए (Matched for you)' : 'Matched for you'}</p>
              </div>
              <div className="space-y-8">
                {schemes.map(s => <SchemeCard key={s.id} scheme={s} userProfile={searchedUser} language={language} />)}
              </div>
            </>
          ) : (
            <div className="text-center mt-20 p-8 bg-red-50 rounded-3xl border-2 border-red-200 shadow-sm">
                <div className="text-6xl mb-4">😔</div>
                <h2 className="text-3xl font-extrabold text-red-700 mb-3">{language === 'Hindi' ? 'कोई योजना नहीं मिली' : 'No schemes found'}</h2>
                <p className="text-xl text-red-600 font-medium">{language === 'Hindi' ? 'कृपया अपनी जानकारी बदलकर पुनः प्रयास करें।' : 'Try changing your details and search again.'}</p>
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
