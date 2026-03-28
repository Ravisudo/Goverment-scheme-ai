import React, { useState, useEffect } from 'react';

export default function JobFilter({ onSubmit, language, prefill }) {
  const [qual, setQual] = useState(prefill?.qualification || '12th');
  const [userType, setUserType] = useState(prefill?.user_type || 'job_seeker');
  const [isFinalYear, setIsFinalYear] = useState(prefill?.is_final_year || false);
  const [age, setAge] = useState('');

  useEffect(() => {
    if (prefill) {
      setQual(prefill.qualification || '12th');
      setUserType(prefill.user_type || 'job_seeker');
      setIsFinalYear(prefill.is_final_year || false);
    }
  }, [prefill]);

  const t = {
    Hindi: {
      title: "अपना प्रोफाइल पूरा करें",
      sub: "बस कुछ जानकारी दें और नौकरियां खोजें",
      whoLabel: "आप कौन हैं?",
      eduLabel: "आपकी पढ़ाई?",
      ageLabel: "आपकी उम्र (Age)?",
      finalYearLabel: "क्या आप अंतिम वर्ष (Final Year) में हैं?",
      submit: "नौकरियां खोजें 🚀"
    },
    Hinglish: {
      title: "Complete Your Profile",
      sub: "Give details to find matching jobs",
      whoLabel: "Who are you?",
      eduLabel: "Your Education?",
      ageLabel: "Your Age?",
      finalYearLabel: "Are you in Final Year?",
      submit: "Find Jobs 🚀"
    }
  }[language] || {
    title: "अपना प्रोफाइल पूरा करें",
    sub: "बस कुछ जानकारी दें और नौकरियां खोजें",
    whoLabel: "आप कौन हैं?",
    eduLabel: "आपकी पढ़ाई?",
    ageLabel: "आपकी उम्र (Age)?",
    finalYearLabel: "क्या आप अंतिम वर्ष (Final Year) में हैं?",
    submit: "नौकरियां खोजें 🚀"
  };

  const qualOptions = [
    { id: "10th", label: "10वीं पास", labelEn: "10th Pass" },
    { id: "12th", label: "12वीं पास", labelEn: "12th Pass" },
    { id: "graduate", label: "ग्रेजुएट", labelEn: "Graduate" },
    { id: "postgraduate", label: "पोस्ट-ग्रेजुएट", labelEn: "Post-Grad" },
  ];

  const userTypeOptions = [
    { id: "student", label: "छात्र", icon: "🎓", labelEn: "Student" },
    { id: "job_seeker", label: "नौकरी की तलाश", icon: "💼", labelEn: "Job Seeker" },
    { id: "working", label: "नौकरीपेशा", icon: "👩‍💻", labelEn: "Working" },
    { id: "farmer", label: "किसान", icon: "👨‍🌾", labelEn: "Farmer" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!qual || !age) {
      alert(language === 'Hindi' ? 'कृपया सभी फ़ील्ड भरें' : 'Please fill all fields');
      return;
    }
    onSubmit({
      qualification: qual,
      age: parseInt(age),
      user_type: userType,
      is_final_year: isFinalYear
    });
  };

  // Progress steps
  const filledSteps = [userType, qual, age].filter(Boolean).length;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      {/* Progress Bar */}
      <div className="flex gap-1.5 mb-8">
        {[0, 1, 2].map(i => (
          <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
            i < filledSteps ? 'bg-gradient-to-r from-saffron-500 to-saffron-400' : 'bg-white/10'
          }`} />
        ))}
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-display font-bold text-white mb-1">{t.title}</h2>
        <p className="text-gray-400 text-sm">{t.sub}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        
        {/* User Type */}
        <div>
          <label className="label-modern">{t.whoLabel}</label>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {userTypeOptions.map(ut => (
              <button key={ut.id} type="button" onClick={() => setUserType(ut.id)}
                className={`py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 ${
                  userType === ut.id
                    ? 'bg-brand-500/20 border-brand-400/40 text-brand-300 shadow-lg shadow-brand-500/10'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20 hover:text-white'
                }`}>
                <span className="text-lg">{ut.icon}</span>
                <span>{language === 'Hindi' ? ut.label : ut.labelEn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Qualification */}
        <div>
          <label className="label-modern">{t.eduLabel}</label>
          <div className="grid grid-cols-2 gap-2">
            {qualOptions.map(q => (
              <button key={q.id} type="button" onClick={() => setQual(q.id)}
                className={`py-4 rounded-xl font-bold text-sm border-2 transition-all duration-300 flex flex-col items-center gap-0.5 active:scale-95 ${
                  qual === q.id
                    ? 'bg-gradient-to-br from-saffron-500 to-saffron-600 border-saffron-400 text-white shadow-lg shadow-saffron-500/20'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20 hover:text-white'
                }`}>
                <span>{language === 'Hindi' ? q.label : q.labelEn}</span>
                <span className={`text-xs ${qual === q.id ? 'text-white/70' : 'text-gray-600'}`}>({q.id.toUpperCase()})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Final Year */}
        {userType === 'student' && (qual === '12th' || qual === 'graduate') && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex items-center justify-between">
            <label className="font-bold text-yellow-300 text-sm flex items-center gap-2 cursor-pointer">
              🎓 {t.finalYearLabel}
            </label>
            <input
              type="checkbox"
              className="w-6 h-6 rounded bg-white/10 border-2 border-white/20 text-saffron-500 focus:ring-saffron-500/30 cursor-pointer"
              checked={isFinalYear}
              onChange={(e) => setIsFinalYear(e.target.checked)}
            />
          </div>
        )}

        {/* Age */}
        <div>
          <label className="label-modern">{t.ageLabel}</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="input-modern"
            placeholder="e.g. 24"
            required
          />
        </div>

        <button type="submit"
          className="btn-accent w-full py-5 text-xl font-extrabold">
          {t.submit}
        </button>
      </form>
    </div>
  );
}
