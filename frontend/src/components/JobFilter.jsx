import React, { useState, useEffect } from 'react';

export default function JobFilter({ onSubmit, language, prefill }) {
  const [qual, setQual] = useState(prefill?.qualification || '12th');
  const [userType, setUserType] = useState(prefill?.user_type || 'job_seeker');
  const [isFinalYear, setIsFinalYear] = useState(prefill?.is_final_year || false);
  const [age, setAge] = useState('');

  // Update when prefill comes in (navigated from landing page quick start)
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
      ageLabel: "आपकी उम्र (Age)?",
      submit: " नौकरियां खोजें 🚀"
    },
    Hinglish: {
      title: "Apni Profile Poori Karein",
      sub: "Give details to find jobs",
      ageLabel: "Aapki umar (Age)?",
      submit: " Find Jobs 🚀"
    }
  }[language] || {
    title: "अपना प्रोफाइल पूरा करें",
    sub: "बस कुछ जानकारी दें और नौकरियां खोजें",
    ageLabel: "आपकी उम्र (Age)?",
    submit: " नौकरियां खोजें 🚀"
  };

  const qualOptions = [
    { id: "10th", label: "10वीं पास", labelEn: "10th Pass" },
    { id: "12th", label: "12वीं पास", labelEn: "12th Pass" },
    { id: "graduate", label: "ग्रेजुएट", labelEn: "Graduate" },
    { id: "postgraduate", label: "पोस्ट-ग्रेजुएट", labelEn: "Post-Graduate" },
  ];
  
  const userTypeOptions = [
    { id: "student", label: "छात्र", icon: "🎓" },
    { id: "job_seeker", label: "नौकरी की तलाश", icon: "💼" },
    { id: "working", label: "नौकरीपेशा", icon: "👩‍💻" },
    { id: "farmer", label: "किसान", icon: "👨‍🌾" },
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

  return (
    <div className="bg-white rounded-[2rem] shadow-xl p-6 sm:p-8 border-2 border-[#ffcc99]">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-gray-800">{t.title}</h2>
        <p className="text-gray-500 font-medium mt-2">{t.sub}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* User Type */}
        <div>
          <label className="block text-xl font-bold text-gray-700 mb-3">{language === 'Hindi' ? "आप कौन हैं?" : "Who are you?"}</label>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {userTypeOptions.map(ut => (
              <button
                key={ut.id}
                type="button"
                onClick={() => setUserType(ut.id)}
                className={`py-3 rounded-xl font-bold border-2 transition-all flex items-center justify-center gap-2 active:scale-95 ${
                  userType === ut.id 
                   ? 'bg-blue-50 border-blue-400 text-blue-700' 
                   : 'bg-white border-gray-200 text-gray-600 hover:border-blue-200'
                }`}
              >
                <span className="text-xl">{ut.icon}</span>
                <span>{ut.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Qualification */}
        <div>
           <label className="block text-xl font-bold text-gray-700 mb-3">{language === 'Hindi' ? "आपकी पढ़ाई क्या है?" : "Your Education?"}</label>
          <div className="grid grid-cols-2 gap-4">
            {qualOptions.map(q => (
              <button
                key={q.id}
                type="button"
                onClick={() => setQual(q.id)}
                className={`py-5 rounded-2xl font-bold text-xl border-[3px] transition-all flex flex-col items-center justify-center gap-1 active:scale-95 ${
                  qual === q.id 
                   ? 'bg-[#ff9933] border-[#ff9933] text-white shadow-md' 
                   : 'bg-white border-gray-200 text-gray-700 hover:border-[#ff9933]/50'
                }`}
              >
                <span>{language === 'Hindi' ? q.label : q.labelEn}</span>
                <span className={`text-sm ${qual === q.id ? 'text-white/80' : 'text-gray-400'}`}>({q.id.toUpperCase()})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Final Year Toggle */}
        {userType === 'student' && (qual === '12th' || qual === 'graduate') && (
          <div className="bg-yellow-50 p-4 border-2 border-yellow-300 rounded-2xl flex items-center justify-between">
            <label className="font-bold text-yellow-900 text-lg flex items-center gap-2 cursor-pointer">
               🎓 {language === 'Hindi' ? 'क्या आप अंतिम वर्ष (Final Year) में हैं?' : 'Are you in your Final Year?'}
            </label>
            <input 
              type="checkbox" 
              className="w-8 h-8 rounded text-[#ff9933] focus:ring-[#ff9933] cursor-pointer"
              checked={isFinalYear}
              onChange={(e) => setIsFinalYear(e.target.checked)}
            />
          </div>
        )}

        <div>
           <label className="block text-xl font-bold text-gray-700 mb-3">{t.ageLabel}</label>
           <input 
             type="number"
             value={age}
             onChange={(e) => setAge(e.target.value)}
             className="w-full bg-gray-50 border-2 border-gray-200 p-5 rounded-2xl text-2xl font-bold focus:border-[#ff9933] focus:ring-0 outline-none transition"
             placeholder="e.g. 24"
             required
           />
        </div>

        <button 
          type="submit" 
          className="w-full bg-[#ff9933] text-white font-extrabold text-2xl py-6 rounded-2xl shadow-xl hover:bg-[#e68a2e] active:scale-95 transition-all text-shadow-sm"
        >
          {t.submit}
        </button>

      </form>
    </div>
  );
}
