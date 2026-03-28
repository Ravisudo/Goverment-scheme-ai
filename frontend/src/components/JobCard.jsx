import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiCalendar, HiLocationMarker, HiUserGroup, HiExternalLink } from 'react-icons/hi';

export default function JobCard({ job, userProfile, language }) {
  const [aiExp, setAiExp] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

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
          item_id: job.id, item_type: "job",
          language: language, user: userProfile
        })
      });
      const data = await res.json();
      setAiExp(data.explanation || "No explanation available.");
    } catch (e) {
      setAiExp(language === 'Hindi' ? "AI अभी उपलब्ध नहीं है।" : "AI is currently unavailable.");
    }
    setLoadingAI(false);
  };

  const matchColor = job.match_type === 'eligible'
    ? { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30', label: language === 'Hindi' ? '✅ योग्य' : '✅ Eligible' }
    : { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30', label: language === 'Hindi' ? '⚠️ शर्तों के साथ' : '⚠️ Conditional' };

  const InfoBadge = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 hover:bg-white/[0.05] transition-colors duration-300">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon className={color} size={14} />
        <span className="text-xs font-medium text-gray-500">{label}</span>
      </div>
      <span className="text-sm font-bold text-white">{value}</span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card card-shine overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
      
      {/* Gradient accent strip */}
      <div className="h-1 bg-saffron-gradient" />

      <div className="p-6 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="text-lg font-display font-bold text-white leading-tight mb-1">
              {job.title}
            </h3>
            <p className="text-sm text-gray-400 font-medium flex items-center gap-1">
              🏢 {job.organization || "Govt. Organization"}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            {(job.match_type === 'eligible' || job.match_type === 'conditional') && (
              <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${matchColor.bg} ${matchColor.text} border ${matchColor.border}`}>
                {matchColor.label}
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-saffron-500/20 text-saffron-400 border border-saffron-500/30">
              {job.department}
            </span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2">
          <InfoBadge icon={HiAcademicCap} label={language === 'Hindi' ? 'योग्यता' : 'Qualification'} value={job.qualification_required} color="text-saffron-400" />
          <InfoBadge icon={HiCalendar} label={language === 'Hindi' ? 'अंतिम तिथि' : 'Last Date'} value={deadline} color="text-red-400" />
          <InfoBadge icon={HiUserGroup} label={language === 'Hindi' ? 'आयु सीमा' : 'Age Limit'} value={`${job.age_min}-${job.age_max} ${language === 'Hindi' ? 'साल' : 'yrs'}`} color="text-blue-400" />
          <InfoBadge icon={HiLocationMarker} label={language === 'Hindi' ? 'स्थान' : 'Location'} value={job.location || "Anywhere"} color="text-violet-400" />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2">
          <a href={job.apply_link || "#"} target="_blank" rel="noreferrer"
            className="btn-accent flex-1 py-3 text-sm flex items-center justify-center gap-2">
            <HiExternalLink size={16} /> {language === 'Hindi' ? 'अप्लाई करें' : 'Apply Now'}
          </a>
          <button onClick={getAIExplanation} disabled={loadingAI || aiExp}
            className={`flex-1 py-3 text-sm font-bold rounded-2xl border transition-all duration-300 flex items-center justify-center gap-2 ${
              aiExp
                ? 'bg-brand-500/10 border-brand-500/20 text-brand-400 cursor-default'
                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-brand-500/15 hover:border-brand-400/30 hover:text-white active:scale-95'
            }`}>
            {loadingAI ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> AI...</>
            ) : aiExp ? '✅ Explained' : (
              <><span>🤖</span> {language === 'Hindi' ? 'AI से समझें' : 'Explain'}</>
            )}
          </button>
        </div>

        {/* AI Explanation */}
        {aiExp && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-brand-500/10 to-violet-500/10 border border-brand-500/20 rounded-2xl p-5">
            <div className="flex gap-3 items-start">
              <span className="text-xl shrink-0">🤖</span>
              <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{aiExp}</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
