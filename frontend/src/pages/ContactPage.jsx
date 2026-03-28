import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiChat, HiChevronDown } from 'react-icons/hi';

export default function ContactPage({ language }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const faqs = [
    {
      q: language === 'Hindi' ? 'क्या यह सेवा मुफ्त है?' : 'Is this service free?',
      a: language === 'Hindi' ? 'हाँ, JanSahayak AI पूरी तरह मुफ्त है।' : 'Yes, JanSahayak AI is completely free to use.',
    },
    {
      q: language === 'Hindi' ? 'क्या मेरा डेटा सुरक्षित है?' : 'Is my data secure?',
      a: language === 'Hindi' ? 'हम आपका कोई भी व्यक्तिगत डेटा स्टोर नहीं करते।' : 'We do not store any of your personal data.',
    },
    {
      q: language === 'Hindi' ? 'AI जवाब कितने सटीक हैं?' : 'How accurate are AI responses?',
      a: language === 'Hindi' ? 'AI आधिकारिक स्रोतों से जानकारी लेता है, लेकिन हमेशा सरकारी वेबसाइट से सत्यापन करें।' : 'AI uses official sources, but always verify from government websites.',
    },
    {
      q: language === 'Hindi' ? 'मैं कैसे अप्लाई करूँ?' : 'How do I apply for schemes/jobs?',
      a: language === 'Hindi' ? 'हर योजना/नौकरी कार्ड में "अप्लाई करें" बटन है जो आधिकारिक पोर्टल पर ले जाएगा।' : 'Each scheme/job card has an "Apply" button that takes you to the official portal.',
    },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-surface-950 pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold text-brand-300 mb-4">
            📩 Contact
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-white mb-3">
            {language === 'Hindi' ? 'हमसे संपर्क करें' : 'Get in Touch'}
          </h1>
          <p className="text-gray-400 text-lg">
            {language === 'Hindi' ? 'कोई सवाल या सुझाव? हमें बताएं!' : 'Have questions or feedback? Let us know!'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg">
                  <HiMail className="text-white" size={20} />
                </div>
                <h2 className="text-xl font-display font-bold text-white">
                  {language === 'Hindi' ? 'संदेश भेजें' : 'Send Message'}
                </h2>
              </div>

              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <p className="text-emerald-400 font-bold text-lg">
                    {language === 'Hindi' ? 'धन्यवाद! आपका संदेश प्राप्त हो गया।' : 'Thank you! Your message has been received.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="label-modern">{language === 'Hindi' ? 'नाम' : 'Name'}</label>
                    <input type="text" required value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="input-modern" placeholder={language === 'Hindi' ? 'आपका नाम' : 'Your name'} />
                  </div>
                  <div>
                    <label className="label-modern">Email</label>
                    <input type="email" required value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="input-modern" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="label-modern">{language === 'Hindi' ? 'संदेश' : 'Message'}</label>
                    <textarea required rows={4} value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="input-modern resize-none" placeholder={language === 'Hindi' ? 'अपना संदेश लिखें...' : 'Write your message...'} />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4">
                    {language === 'Hindi' ? 'भेजें 📤' : 'Send 📤'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-lg">
                  <HiChat className="text-white" size={20} />
                </div>
                <h2 className="text-xl font-display font-bold text-white">FAQ</h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.03] transition-colors">
                      <span className="font-bold text-white text-sm pr-4">{faq.q}</span>
                      <HiChevronDown className={`text-gray-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} size={18} />
                    </button>
                    {openFaq === i && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="px-4 pb-4">
                        <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
