import React, { useState } from 'react';

export default function JobCard({ job, userProfile, language }) {
  const [aiExp, setAiExp] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // Safely format date if available
  const deadline = job.application_last_date 
    ? new Date(job.application_last_date).toLocaleDateString(language === 'Hindi' ? 'hi-IN' : 'en-IN')
    : "Not specified";

  const getAIExplanation = async () => {
    if (aiExp) return;
    setLoadingAI(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${apiUrl}/api/chat/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item_id: job.id,
          item_type: "job",
          language: language,
          user: userProfile
        })
      });
      const data = await res.json();
      setAiExp(data.explanation || "No explanation available.");
    } catch (e) {
      console.error(e);
      setAiExp(language === 'Hindi' ? "असुविधा के लिए खेद है, AI अभी उपलब्ध नहीं है।" : "Sorry, AI is currently unavailable.");
    }
    setLoadingAI(false);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-lg border-[3px] border-[#ffe6cc] relative overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      
      {/* Decorative Ribbon */}
      <div className="absolute top-0 right-0 flex shadow-sm rounded-bl-xl overflow-hidden z-10">
        {job.match_type === 'conditional' && (
          <div className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-2 border-r border-yellow-500">
            ⚠️ {language === 'Hindi' ? 'शर्तों के साथ योग्य' : 'Conditional'}
          </div>
        )}
        {job.match_type === 'eligible' && (
           <div className="bg-green-500 text-white text-xs font-bold px-3 py-2 border-r border-green-600">
            ✅ {language === 'Hindi' ? 'योग्य' : 'Eligible'}
          </div>
        )}
        <div className="bg-[#ff9933] text-white text-xs font-bold px-4 py-2">
          {job.department}
        </div>
      </div>

      <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 leading-tight">
        {job.title}
      </h3>
      
      <p className="text-gray-600 font-bold mb-6 text-lg">🏢 {job.organization || "Govt. Organization"}</p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-[#fff5e6] p-4 rounded-2xl border border-[#ffcc99]">
          <span className="block text-sm text-gray-500 font-bold mb-1">🎓 योग्यता (Qualification)</span>
          <span className="block font-extrabold text-gray-900 text-xl">{job.qualification_required}</span>
        </div>
        <div className="bg-red-50 p-4 rounded-2xl border border-red-200">
          <span className="block text-sm text-red-400 font-bold mb-1">⏳ अंतिम तिथि (Last Date)</span>
          <span className="block font-extrabold text-red-700 text-xl">{deadline}</span>
        </div>
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200">
          <span className="block text-sm text-blue-400 font-bold mb-1">🎂 आयु (Age Limit)</span>
          <span className="block font-extrabold text-blue-700 text-xl">{job.age_min}-{job.age_max} {language === 'Hindi' ? 'साल' : 'Years'}</span>
        </div>
        <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200">
          <span className="block text-sm text-purple-400 font-bold mb-1">📍 स्थान (Location)</span>
          <span className="block font-extrabold text-purple-700 text-xl">{job.location || "Anywhere"}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <a 
          href={job.apply_link || "#"} 
          target="_blank" rel="noreferrer"
          className="flex-1 bg-[#ff9933] text-white text-center font-extrabold text-xl py-4 px-6 rounded-2xl shadow-lg hover:bg-[#e68a2e] active:scale-95 transition-all text-shadow-sm flex items-center justify-center gap-2"
        >
          📝 {language === 'Hindi' ? 'अप्लाई करें' : 'Apply Now'}
        </a>
        <button 
          onClick={getAIExplanation}
          disabled={loadingAI || aiExp}
          className={`flex-1 font-bold text-xl py-4 px-6 rounded-2xl border-[3px] transition flex items-center justify-center gap-2 ${
            aiExp 
              ? 'bg-blue-50 border-blue-200 text-blue-800 cursor-default' 
              : 'bg-white border-blue-400 text-blue-600 shadow-sm hover:bg-blue-50 active:scale-95'
          }`}
        >
          {loadingAI ? (
            <span className="animate-pulse">🤖 {language === 'Hindi' ? 'AI सोच रहा है...' : 'AI thinking...'}</span>
          ) : aiExp ? (
            <span>✅ {language === 'Hindi' ? 'AI समझा दिया' : 'AI Explained'}</span>
          ) : (
            <span>🤖 {language === 'Hindi' ? 'आसान भाषा में समझें' : 'Explain Simply'}</span>
          )}
        </button>
      </div>

      {aiExp && (
        <div className="mt-6 p-6 bg-blue-50 rounded-2xl border-2 border-blue-200 animate-fade-in text-lg font-medium text-blue-900 leading-relaxed shadow-inner">
           <div className="flex gap-4 items-start">
             <span className="text-3xl">🤖</span>
             <p className="whitespace-pre-wrap">{aiExp}</p>
           </div>
        </div>
      )}
    </div>
  );
}
