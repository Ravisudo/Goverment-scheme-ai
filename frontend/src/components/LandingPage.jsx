import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiLightningBolt, HiShieldCheck, HiDeviceMobile, HiChip } from 'react-icons/hi';

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function LandingPage({ language }) {
  const navigate = useNavigate();

  const t = {
    Hindi: {
      hero: "सरकारी योजनाएं और नौकरियां",
      heroHighlight: "अब AI से खोजें",
      sub: "छात्र, नौकरी खोजने वाले, किसान — सभी के लिए AI-powered मार्गदर्शन",
      schemesBtn: "🧾 योजनाएं खोजें",
      jobsBtn: "💼 नौकरियां खोजें",
      quick: "Quick Start:",
      how: "कैसे काम करता है?",
      stateTitle: "📍 राज्य के अनुसार खोजें",
      trustTitle: "भरोसेमंद क्यों?",
      stats: { schemes: "योजनाएं", jobs: "नौकरियां", states: "राज्य", users: "उपयोगकर्ता" },
      step1: "जानकारी दें", step1d: "अपनी उम्र, पढ़ाई और आय बताएं",
      step2: "AI जांच करता है", step2d: "सिस्टम आपके लिए सही विकल्प ढूंढता है",
      step3: "अवसर पाएं", step3d: "फायदे जानें और सीधा अप्लाई करें",
    },
    Hinglish: {
      hero: "Govt Schemes & Jobs",
      heroHighlight: "Find with AI",
      sub: "Students, Job Seekers, Farmers — AI-Powered Guidance for Everyone",
      schemesBtn: "🧾 Find Schemes",
      jobsBtn: "💼 Find Jobs",
      quick: "Quick Start:",
      how: "How it works?",
      stateTitle: "📍 Search by State",
      trustTitle: "Why Trust Us?",
      stats: { schemes: "Schemes", jobs: "Jobs", states: "States", users: "Users" },
      step1: "Share Info", step1d: "Tell us your age, education & income",
      step2: "AI Analyzes", step2d: "System finds the best options for you",
      step3: "Get Results", step3d: "Know benefits & apply directly",
    }
  }[language] || {};

  const features = [
    { icon: <HiLightningBolt size={28} />, label: language === 'Hindi' ? 'तेज़ और आसान' : 'Fast & Easy', color: 'from-yellow-400 to-orange-500' },
    { icon: <HiChip size={28} />, label: language === 'Hindi' ? 'AI आधारित' : 'AI Powered', color: 'from-brand-400 to-violet-500' },
    { icon: <HiDeviceMobile size={28} />, label: language === 'Hindi' ? 'मोबाइल फ्रेंडली' : 'Mobile Friendly', color: 'from-cyan-400 to-blue-500' },
    { icon: <HiShieldCheck size={28} />, label: language === 'Hindi' ? 'सुरक्षित' : 'Secure', color: 'from-emerald-400 to-green-500' },
  ];

  const profiles = [
    { label: '🎓 Student', type: 'student', qual: '12th', fy: false },
    { label: '🎓 Final Year', type: 'student', qual: '12th', fy: true },
    { label: '💼 Job Seeker', type: 'job_seeker', qual: 'graduate', fy: false },
    { label: '👩‍💻 Working', type: 'working', qual: 'graduate', fy: false },
    { label: '👨‍🌾 Farmer', type: 'farmer', qual: '10th', fy: false },
  ];

  const states = ['Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Rajasthan', 'Haryana', 'Maharashtra', 'Delhi', 'All India'];

  const steps = [
    { icon: '📋', title: t.step1, desc: t.step1d, color: 'from-brand-500 to-brand-700' },
    { icon: '🤖', title: t.step2, desc: t.step2d, color: 'from-violet-500 to-purple-700' },
    { icon: '🎯', title: t.step3, desc: t.step3d, color: 'from-saffron-500 to-saffron-700' },
  ];

  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <div className="min-h-screen bg-surface-950 text-white font-sans pt-16">

      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36 px-6">
        <div className="mesh-overlay" />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="particle" style={{
            width: `${8 + i * 4}px`, height: `${8 + i * 4}px`,
            background: i % 2 === 0 ? 'rgba(99,102,241,0.3)' : 'rgba(249,115,22,0.25)',
            left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 25}%`,
          }} />
        ))}

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold text-brand-300 mb-6">
              🇮🇳 Made for India • AI Powered
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-tight mb-4 leading-[1.1]">
            {t.hero}
            <br />
            <span className="gradient-text">{t.heroHighlight}</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.sub}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto mb-10">
            <button onClick={() => navigate('/schemes')} className="btn-primary text-xl py-5 flex-1 flex items-center justify-center gap-2">
              {t.schemesBtn}
            </button>
            <button onClick={() => navigate('/jobs')} className="btn-accent text-xl py-5 flex-1 flex items-center justify-center gap-2">
              {t.jobsBtn}
            </button>
          </motion.div>

          {/* Quick Start Profiles */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card-light p-5 max-w-2xl mx-auto">
            <p className="text-sm font-bold text-gray-400 mb-3">{t.quick}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {profiles.map(p => (
                <button key={p.label}
                  onClick={() => navigate('/jobs', { state: { prefill: { user_type: p.type, qualification: p.qual, is_final_year: p.fy } } })}
                  className="px-4 py-2 rounded-xl text-sm font-bold bg-white/5 border border-white/10 text-gray-300 hover:bg-brand-500/20 hover:border-brand-400/50 hover:text-white transition-all duration-300 active:scale-95">
                  {p.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {[
            { val: 50, suf: '+', label: t.stats?.schemes, icon: '🧾' },
            { val: 100, suf: '+', label: t.stats?.jobs, icon: '💼' },
            { val: 28, suf: '+', label: t.stats?.states, icon: '📍' },
            { val: 1000, suf: '+', label: t.stats?.users, icon: '👥' },
          ].map((stat, i) => (
            <div key={i} className={`py-8 px-6 text-center ${i < 3 ? 'border-r border-white/10' : ''} ${i < 2 ? 'border-b md:border-b-0 border-white/10' : i === 2 ? 'border-b md:border-b-0 border-white/10' : ''}`}>
              <span className="text-2xl mb-1 block">{stat.icon}</span>
              <div className="text-3xl sm:text-4xl font-display font-black text-white">
                <AnimatedCounter target={stat.val} suffix={stat.suf} />
              </div>
              <div className="text-sm text-gray-400 font-medium mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-16 px-6">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp}
              className="glass-card-light p-6 text-center hover:scale-[1.03] hover:bg-white/10 transition-all duration-300 group cursor-default">
              <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <span className="font-bold text-white text-base">{f.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── State Selection ─── */}
      <section className="py-16 px-6 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="section-heading mb-2">{t.stateTitle}</h2>
          <p className="text-gray-400 mb-10">{language === 'Hindi' ? 'अपने राज्य पर क्लिक करें' : 'Click on your state'}</p>
          
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {states.map(state => (
              <motion.button key={state} variants={fadeUp}
                onClick={() => navigate(`/state/${state}`)}
                className="glass-card-light p-4 text-center font-bold text-gray-300 hover:text-white hover:bg-brand-500/15 hover:border-brand-400/30 transition-all duration-300 active:scale-95 group">
                <span className="group-hover:scale-110 inline-block transition-transform duration-300">
                  {state === 'All India' ? '🇮🇳 ' : '📍 '}{state}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-heading text-center mb-4">{t.how}</h2>
          <p className="text-gray-400 text-center mb-14">{language === 'Hindi' ? 'बस 3 आसान स्टेप्स' : 'Just 3 easy steps'}</p>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid sm:grid-cols-3 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden sm:block absolute top-16 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-brand-500 via-violet-500 to-saffron-500 opacity-30" />

            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp}
                className="glass-card p-8 text-center relative hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-3xl shadow-lg relative z-10`}>
                  {step.icon}
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-sm font-bold text-brand-300">
                  {i + 1}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Trust Section ─── */}
      <section className="py-16 px-6 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading mb-8">{t.trustTitle}</h2>
          <div className="glass-card p-8 text-left space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-2xl shrink-0 mt-0.5">🛡️</span>
              <p className="text-gray-300 text-base leading-relaxed">
                {language === 'Hindi'
                  ? 'हम आधिकारिक स्रोतों (official sources) का उपयोग करते हैं। सभी डेटा सरकारी वेबसाइट से लिया जाता है।'
                  : 'We use official sources. All data is sourced from government websites.'}
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl shrink-0 mt-0.5">🔒</span>
              <p className="text-gray-300 text-base leading-relaxed">
                {language === 'Hindi'
                  ? 'आपका डेटा हमारे पास स्टोर नहीं होता। सारी जानकारी सुरक्षित रहती है।'
                  : 'We do not store your personal data. All information stays secure.'}
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl shrink-0 mt-0.5">⚠️</span>
              <p className="text-gray-300 text-base leading-relaxed">
                {language === 'Hindi'
                  ? 'यह प्लेटफॉर्म केवल मार्गदर्शन देता है। कृपया आधिकारिक वेबसाइट से सत्यापन करें।'
                  : 'This platform provides guidance only. Please verify from official government websites.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="mesh-overlay opacity-50" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-black mb-4">
            {language === 'Hindi' ? 'अभी अपनी योजना खोजें!' : 'Find Your Scheme Now!'}
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            {language === 'Hindi' ? '1 मिनट में AI आपके लिए सबसे अच्छे विकल्प ढूंढेगा' : 'AI will find the best options for you in 1 minute'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/schemes')} className="btn-primary text-xl py-5 px-10 animate-glow-pulse">
              {t.schemesBtn}
            </button>
            <button onClick={() => navigate('/jobs')} className="btn-accent text-xl py-5 px-10">
              {t.jobsBtn}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
