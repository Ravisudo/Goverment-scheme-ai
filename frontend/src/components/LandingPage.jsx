import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage({ language }) {
  const navigate = useNavigate();
  
  const texts = {
     Hindi: {
        hero: "सरकारी योजनाएं और नौकरियां \n अब आसान",
        sub: "छात्र, नौकरी खोजने वाले, और काम करने वाले — सभी के लिए",
        schemesBtn: "🧾 योजनाएं खोजें",
        jobsBtn: "💼 नौकरियां खोजें",
        how: "कैसे काम करता है?",
        quick: "त्वरित शुरुआत (Quick Start):"
     },
     Hinglish: {
        hero: "Govt Schemes & Jobs \n Made Easy",
        sub: "Students, Job Seekers, Working Professionals — For Everyone",
        schemesBtn: "🧾 Find Schemes",
        jobsBtn: "💼 Find Jobs",
        how: "How it works?",
        quick: "Quick Start Profiles:"
     }
  };
  const t = texts[language] || texts.Hindi;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 animate-fade-in">
      
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-brand-600 to-teal-500 text-white pt-16 pb-20 px-6 text-center shadow-xl mb-10">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-bold mb-6 backdrop-blur-sm border border-white/30">
            🇮🇳 भारत के लिए (For India)
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-md whitespace-pre-line leading-tight">
            {t.hero}
          </h1>
          <p className="text-2xl sm:text-3xl font-medium opacity-95 mb-10 leading-relaxed max-w-2xl mx-auto">
            {t.sub}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5 max-w-2xl mx-auto mb-8">
            <button onClick={() => navigate('/schemes')} className="bg-white text-brand-700 font-extrabold text-2xl py-6 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform active:scale-95 flex-1 border-b-4 border-brand-200">
              {t.schemesBtn}
            </button>
            <button onClick={() => navigate('/jobs')} className="bg-[#ff9933] text-white font-extrabold text-2xl py-6 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform active:scale-95 flex-1 border-b-4 border-[#cc7a29]">
              {t.jobsBtn}
            </button>
          </div>
          
          <div className="mt-8 bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20">
             <p className="text-xl font-bold mb-4">{t.quick}</p>
             <div className="flex flex-wrap justify-center gap-3">
               <button onClick={() => navigate('/jobs', {state: {prefill: {user_type: "student", qualification: "12th", is_final_year: false}}})} className="bg-white text-brand-700 font-bold py-3 px-5 rounded-xl hover:bg-brand-50 transition shadow-sm border-b-2 border-brand-200">
                 🎓 Student
               </button>
               <button onClick={() => navigate('/jobs', {state: {prefill: {user_type: "student", qualification: "12th", is_final_year: true}}})} className="bg-yellow-400 text-yellow-900 font-bold py-3 px-5 rounded-xl hover:bg-yellow-300 transition shadow-sm border-b-2 border-yellow-500">
                 🎓 Final Year!
               </button>
               <button onClick={() => navigate('/jobs', {state: {prefill: {user_type: "job_seeker", qualification: "graduate", is_final_year: false}}})} className="bg-white text-brand-700 font-bold py-3 px-5 rounded-xl hover:bg-brand-50 transition shadow-sm border-b-2 border-brand-200">
                 💼 Job Seeker
               </button>
               <button onClick={() => navigate('/jobs', {state: {prefill: {user_type: "working", qualification: "graduate", is_final_year: false}}})} className="bg-white text-brand-700 font-bold py-3 px-5 rounded-xl hover:bg-brand-50 transition shadow-sm border-b-2 border-brand-200">
                 👩‍💻 Working
               </button>
               <button onClick={() => navigate('/jobs', {state: {prefill: {user_type: "farmer", qualification: "10th", is_final_year: false}}})} className="bg-white text-green-700 font-bold py-3 px-5 rounded-xl hover:bg-green-50 transition shadow-sm border-b-2 border-green-200">
                 👨‍🌾 Farmer
               </button>
             </div>
          </div>

          <div className="mt-8">
            <a href="#how-it-works" className="inline-block bg-brand-700/40 border-[3px] border-white text-white font-bold text-xl py-3 px-8 rounded-full hover:bg-white/10 transition">
              {t.how}
            </a>
          </div>
        </div>
      </header>

      {/* State Selection */}
      <section className="px-6 mb-16 max-w-5xl mx-auto w-full text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8 border-b-4 border-brand-500 inline-block pb-2">
           📍 {language === 'Hindi' ? 'राज्य के अनुसार खोजें' : 'Search by State'}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {['Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Rajasthan', 'Haryana', 'Maharashtra', 'Delhi', 'All India'].map(state => (
             <button 
               key={state}
               onClick={() => navigate(`/state/${state}`)}
               className="bg-white border-2 border-brand-100 p-4 rounded-2xl shadow-sm text-center hover:bg-brand-50 hover:border-brand-400 hover:shadow-md transition active:scale-95 font-bold text-gray-800 text-lg flex items-center justify-center"
             >
               {state === 'All India' ? '🇮🇳 ' + state : state}
             </button>
           ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 mb-16 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="bg-white p-5 rounded-3xl shadow-md border border-gray-100">
            <span className="text-4xl block mb-2">⚡</span>
            <span className="font-bold text-xl text-gray-800">तेज़ और आसान</span>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-md border border-gray-100">
            <span className="text-4xl block mb-2">🧠</span>
            <span className="font-bold text-xl text-gray-800">AI आधारित</span>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-md border border-gray-100">
            <span className="text-4xl block mb-2">📱</span>
            <span className="font-bold text-xl text-gray-800">मोबाइल फ्रेंडली</span>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-md border border-gray-100">
            <span className="text-4xl block mb-2">🔒</span>
            <span className="font-bold text-xl text-gray-800">सुरक्षित</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-12 bg-white w-full border-t border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-12">कैसे काम करता है?</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-100 w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl mb-4 shadow-sm border-4 border-white">
                📋
              </div>
              <h3 className="text-2xl font-bold text-gray-800">1. जानकारी दें</h3>
              <p className="text-gray-500 mt-2 text-lg">अपनी उम्र, पढ़ाई और आय बताएं</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl mb-4 shadow-sm border-4 border-white">
                🤖
              </div>
              <h3 className="text-2xl font-bold text-gray-800">2. AI जांच करता है</h3>
              <p className="text-gray-500 mt-2 text-lg">सिस्टम आपके लिए सही विकल्प ढूंढता है</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl mb-4 shadow-sm border-4 border-white">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-gray-800">3. सही अवसर पाएँ</h3>
              <p className="text-gray-500 mt-2 text-lg">फायदे जानें और सीधा अप्लाई करें</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Disclaimer */}
      <section className="px-6 py-12 bg-gray-50 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">JanSahayak AI पर भरोसा क्यों?</h2>
        <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-3xl text-left">
          <p className="text-xl text-yellow-900 font-medium mb-4 flex items-start gap-3">
             <span>🛡️</span> 
             <span>हम आधिकारिक स्रोतों (official sources) का उपयोग करते हैं।</span>
          </p>
          <p className="text-xl text-yellow-900 font-medium flex items-start gap-3">
             <span>⚠️</span> 
             <span>यह प्लेटफॉर्म केवल मार्गदर्शन (guidance) देता है। कृपया आधिकारिक चुनाव और वेबसाइट से सत्यापन (verify) करें।</span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center mt-auto">
        <p className="text-lg font-bold text-gray-300 mb-4">JanSahayak AI © 2026</p>
        <div className="flex justify-center gap-6 text-base">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Use</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
        <p className="mt-8 text-sm opacity-50 px-4">
          Disclaimer: This AI provides guidance only. Verify from official gov sources.
        </p>
      </footer>

    </div>
  );
}
