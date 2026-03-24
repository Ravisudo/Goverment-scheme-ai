import React, { useState } from 'react';

export default function SchemeCard({ scheme, userProfile, language = 'Hindi' }) {
  const [aiText, setAiText] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const t = {
    Hindi: {
      eligible: "आप योग्य हैं क्योंकि आपकी जानकारी नियमों से मेल खाती है",
      benefitsTitle: "💰 फायदे (Benefits)",
      docsTitle: "📄 कागज (Documents)",
      applyStepsTitle: "🪜 आवेदन कैसे करें",
      aiTitle: "🤖 आसान भाषा में (Simple Info)",
      btnAi: "सरल जानकारी पाएं 🧠",
      btnApply: "अप्लाई करें 🚀",
      error: "सरल जानकारी उपलब्ध नहीं है",
      loading: "जानकारी ला रहा हूँ..."
    },
    Hinglish: {
      eligible: "Aap eligible hain! (Rules matched)",
      benefitsTitle: "💰 Fayde (Benefits)",
      docsTitle: "📄 Zaruri Kagaz (Docs)",
      applyStepsTitle: "🪜 Apply Kaise Karein",
      aiTitle: "🤖 Aasan Bhasha me",
      btnAi: "Simple Bhasha me samjhein 🧠",
      btnApply: "Apply Karein 🚀",
      error: "Saral jankari uplabdh nahi hai (Explanation unavailable)",
      loading: "Jankari laa raha hu..."
    }
  }[language];

  const askAi = async () => {
    setLoadingAi(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${apiUrl}/api/chat/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item_id: scheme.id,
          item_type: "scheme",
          language: language,
          user: userProfile
        })
      });
      const data = await res.json();
      if(data.explanation && !data.explanation.includes('Error')) {
          setAiText(data.explanation);
      } else {
          setAiText(t.error);
      }
    } catch(e) {
      setAiText(t.error);
    }
    setLoadingAi(false);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-[0_10px_40px_-5px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col gap-6 animate-fade-in-up transition-all hover:-translate-y-1">
      <div className="flex items-start gap-4 mb-2">
         <div className="bg-green-100 text-green-700 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-2xl shrink-0 mt-1">
            🟢
         </div>
         <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
           {scheme.name}
         </h3>
      </div>
      
      <div className="bg-green-50 p-5 rounded-3xl border border-green-200 shadow-sm">
        <div className="font-bold text-green-800 text-xl sm:text-2xl flex items-center gap-3">
           <span className="text-3xl drop-shadow-sm">✅</span> {t.eligible}
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 shadow-sm">
        <span className="font-extrabold text-blue-900 text-2xl block mb-3">
          {t.benefitsTitle}
        </span> 
        <p className="text-gray-800 text-xl leading-relaxed font-bold opacity-90">{scheme.benefits}</p>
      </div>

      <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 shadow-sm">
        <span className="font-extrabold text-orange-900 text-2xl block mb-3">
          {t.docsTitle}
        </span> 
        <p className="text-gray-800 text-xl leading-relaxed font-bold opacity-90">{scheme.required_documents}</p>
      </div>

      {/* Mocking generic apply steps based on requirement "आवेदन के स्टेप्स" */}
      <div className="bg-purple-50 p-6 rounded-3xl border border-purple-100 shadow-sm">
        <span className="font-extrabold text-purple-900 text-2xl block mb-3">
          {t.applyStepsTitle}
        </span> 
        <ol className="list-decimal ml-6 text-gray-800 text-xl leading-relaxed font-bold opacity-90 space-y-2">
            <li>ज़रूरी कागज़ तैयार करें</li>
            <li>नीचे दिए गए 'अप्लाई करें' बटन पर क्लिक करें</li>
            <li>आधिकारिक पोर्टल पर फॉर्म भरें</li>
        </ol>
      </div>

      {aiText && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-3xl border-[3px] border-yellow-300 shadow-inner">
          <span className="font-extrabold text-yellow-900 text-2xl block mb-3 flex items-center gap-2">
            {t.aiTitle}
          </span>
          <p className="text-gray-900 text-xl font-bold leading-relaxed">{aiText}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-5 mt-4">
        {!aiText && (
          <button onClick={askAi} className="btn-secondary flex-1 border-gray-200 py-5 text-xl sm:text-2xl" disabled={loadingAi}>
            {loadingAi ? t.loading : t.btnAi}
          </button>
        )}
        <a href={scheme.application_link} target="_blank" rel="noreferrer" className="btn-primary flex-1 shadow-brand-500/30 py-5 text-xl sm:text-2xl">
          {t.btnApply}
        </a>
      </div>
    </div>
  );
}
