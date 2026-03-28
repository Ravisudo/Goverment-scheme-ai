import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiDocumentText, HiCash, HiClipboardList, HiExternalLink } from 'react-icons/hi';

export default function SchemeCard({ scheme, userProfile, language = 'Hindi' }) {
  const [aiText, setAiText] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const t = {
    Hindi: {
      eligible: "आप योग्य हैं",
      benefitsTitle: "फायदे (Benefits)",
      docsTitle: "कागज (Documents)",
      applyStepsTitle: "आवेदन कैसे करें",
      aiTitle: "🤖 आसान भाषा में",
      btnAi: "सरल जानकारी पाएं 🧠",
      btnApply: "अप्लाई करें",
      error: "सरल जानकारी उपलब्ध नहीं है",
      loading: "जानकारी ला रहा हूँ..."
    },
    Hinglish: {
      eligible: "You are Eligible!",
      benefitsTitle: "Benefits",
      docsTitle: "Required Documents",
      applyStepsTitle: "How to Apply",
      aiTitle: "🤖 Simple Explanation",
      btnAi: "Explain Simply 🧠",
      btnApply: "Apply Now",
      error: "Explanation unavailable",
      loading: "Loading..."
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
          item_id: scheme.id, item_type: "scheme",
          language: language, user: userProfile
        })
      });
      const data = await res.json();
      setAiText(data.explanation && !data.explanation.includes('Error') ? data.explanation : t.error);
    } catch (e) {
      setAiText(t.error);
    }
    setLoadingAi(false);
  };

  const InfoSection = ({ icon: Icon, title, children, color }) => (
    <div className={`bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 hover:bg-white/[0.05] transition-colors duration-300`}>
      <div className={`flex items-center gap-2 mb-3`}>
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon className="text-white" size={16} />
        </div>
        <span className="font-bold text-white text-sm">{title}</span>
      </div>
      <div className="text-gray-300 text-sm leading-relaxed">{children}</div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card card-shine p-6 flex flex-col gap-4 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
      
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-lg shrink-0 shadow-lg">
          ✅
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-display font-bold text-white leading-tight mb-1">
            {scheme.name}
          </h3>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            ✓ {t.eligible}
          </span>
        </div>
      </div>

      {/* Benefits */}
      <InfoSection icon={HiCash} title={t.benefitsTitle} color="from-blue-500 to-blue-700">
        {scheme.benefits}
      </InfoSection>

      {/* Expandable Content */}
      <button onClick={() => setExpanded(!expanded)} className="text-sm font-bold text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1">
        {expanded ? '▲ Less Details' : '▼ More Details'}
      </button>

      {expanded && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-4">
          <InfoSection icon={HiDocumentText} title={t.docsTitle} color="from-saffron-500 to-saffron-700">
            {scheme.required_documents}
          </InfoSection>
          <InfoSection icon={HiClipboardList} title={t.applyStepsTitle} color="from-violet-500 to-purple-700">
            <ol className="list-decimal ml-4 space-y-1">
              <li>{language === 'Hindi' ? 'ज़रूरी कागज़ तैयार करें' : 'Prepare required documents'}</li>
              <li>{language === 'Hindi' ? 'नीचे अप्लाई बटन पर क्लिक करें' : 'Click Apply button below'}</li>
              <li>{language === 'Hindi' ? 'आधिकारिक पोर्टल पर फॉर्म भरें' : 'Fill the form on official portal'}</li>
            </ol>
          </InfoSection>
        </motion.div>
      )}

      {/* AI Explanation */}
      {aiText && (
        <div className="bg-gradient-to-br from-brand-500/10 to-violet-500/10 border border-brand-500/20 rounded-2xl p-5">
          <span className="font-bold text-brand-300 text-sm block mb-2">{t.aiTitle}</span>
          <p className="text-gray-300 text-sm leading-relaxed">{aiText}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        {!aiText && (
          <button onClick={askAi} disabled={loadingAi}
            className="btn-secondary flex-1 py-3 text-sm flex items-center justify-center gap-2">
            {loadingAi ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {t.loading}</>
            ) : t.btnAi}
          </button>
        )}
        <a href={scheme.application_link} target="_blank" rel="noreferrer"
          className="btn-primary flex-1 py-3 text-sm flex items-center justify-center gap-2">
          <HiExternalLink size={16} /> {t.btnApply}
        </a>
      </div>
    </motion.div>
  );
}
