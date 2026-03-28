import React from 'react';
import { motion } from 'framer-motion';
import { HiLightBulb, HiCode, HiUserGroup, HiGlobe } from 'react-icons/hi';

export default function AboutPage({ language }) {
  const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

  const sections = [
    {
      icon: <HiLightBulb size={24} />,
      title: language === 'Hindi' ? 'हमारा मिशन' : 'Our Mission',
      desc: language === 'Hindi'
        ? 'भारत के हर नागरिक को सरकारी योजनाओं और नौकरियों तक आसान पहुंच देना। AI तकनीक का उपयोग करके, हम सही योजना से सही व्यक्ति को जोड़ते हैं।'
        : 'Making government schemes and job opportunities accessible to every Indian citizen. Using AI technology, we connect the right person to the right scheme.',
      color: 'from-brand-500 to-brand-700'
    },
    {
      icon: <HiCode size={24} />,
      title: language === 'Hindi' ? 'हमारी तकनीक' : 'Our Technology',
      desc: language === 'Hindi'
        ? 'React.js, FastAPI, और AI/ML मॉडल से बना यह प्लेटफॉर्म बुद्धिमान मिलान (smart matching) करता है। आपका डेटा सुरक्षित रहता है।'
        : 'Built with React.js, FastAPI, and AI/ML models for intelligent matching. Your data stays secure and private.',
      color: 'from-violet-500 to-purple-700'
    },
    {
      icon: <HiUserGroup size={24} />,
      title: language === 'Hindi' ? 'किसके लिए' : 'Who Is It For',
      desc: language === 'Hindi'
        ? 'छात्र, नौकरी खोजने वाले, किसान, व्यापारी, और हर भारतीय नागरिक जो सरकारी लाभ पाना चाहता है।'
        : 'Students, job seekers, farmers, entrepreneurs, and every Indian citizen looking for government benefits.',
      color: 'from-saffron-500 to-saffron-700'
    },
    {
      icon: <HiGlobe size={24} />,
      title: language === 'Hindi' ? 'भाषा सहायता' : 'Language Support',
      desc: language === 'Hindi'
        ? 'हिंदी और हिंग्लिश में उपलब्ध। आसान भाषा में AI समझाता है ताकि everyone समझ सके।'
        : 'Available in Hindi and Hinglish. AI explains everything in simple language so everyone can understand.',
      color: 'from-emerald-500 to-emerald-700'
    },
  ];

  const techStack = [
    { name: 'React.js', emoji: '⚛️' },
    { name: 'FastAPI', emoji: '⚡' },
    { name: 'SQLite', emoji: '🗄️' },
    { name: 'AI/ML', emoji: '🧠' },
    { name: 'Tailwind CSS', emoji: '🎨' },
    { name: 'Framer Motion', emoji: '✨' },
  ];

  return (
    <div className="min-h-screen bg-surface-950 pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold text-brand-300 mb-4">
            ℹ️ About
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-white mb-4">
            JanSahayak <span className="gradient-text">AI</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {language === 'Hindi'
              ? 'AI-संचालित प्लेटफॉर्म जो भारतीय नागरिकों को सरकारी योजनाओं और नौकरियों से जोड़ता है।'
              : 'AI-powered platform connecting Indian citizens with government schemes and job opportunities.'}
          </p>
        </motion.div>

        {/* Sections */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="grid sm:grid-cols-2 gap-5 mb-16">
          {sections.map((s, i) => (
            <motion.div key={i} variants={fadeUp}
              className="glass-card p-6 hover:-translate-y-1 transition-transform duration-300">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-lg mb-4`}>
                {s.icon}
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center">
          <h2 className="section-heading mb-8">{language === 'Hindi' ? 'तकनीक (Tech Stack)' : 'Tech Stack'}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <span key={i} className="glass-card-light px-5 py-3 text-sm font-bold text-gray-300 flex items-center gap-2 hover:bg-white/10 hover:text-white transition-all duration-300">
                <span className="text-lg">{tech.emoji}</span> {tech.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
