import React, { useState, useEffect, useRef } from 'react';

// Steps: 0: Welcome, 1: Age, 2: Income, 3: Category, 4: Occupation, 5: State, 6: Loading/Done
export default function ChatFlow({ onSubmit, loading, language }) {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [userData, setUserData] = useState({
    age: null, income: null, category: null, occupation: null, state: 'all'
  });
  const bottomRef = useRef(null);

  const texts = {
    Hindi: {
      welcome: "नमस्ते! मैं जनसहायक हूँ। सिर्फ 1 मिनट में आपके लिए सही सरकारी योजना ढूंढूँगा।",
      startBtn: "🚀 शुरू करें",
      askAge: "आपकी उम्र (Age) क्या है?",
      askIncome: "आपकी सालाना आय (Yearly Income)?",
      askCategory: "आप किस वर्ग (Category) से हैं?",
      askOccupation: "आप क्या काम करते हैं (Occupation)?",
      skip: "⏭️ छोड़ें (Skip)"
    },
    Hinglish: {
      welcome: "Namaste! Main JanSahayak hoon. Main 1 min me aapke liye best scheme dhundhunga.",
      startBtn: "🚀 Shuru karein",
      askAge: "Aapki umar (Age) kya hai?",
      askIncome: "Aapki saalana aamdani (Income)?",
      askCategory: "Aapki category (SC/ST/OBC/General) kya hai?",
      askOccupation: "Aap kya kaam karte hain (Occupation)?",
      skip: "⏭️ Skip karein"
    }
  };

  const t = texts[language] || texts.Hindi;

  useEffect(() => {
    // Initial msg
    setMessages([{ sender: 'bot', text: t.welcome }]);
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step]);

  const addMsg = (sender, text) => {
    setMessages(prev => [...prev, { sender, text }]);
  };

  const nextStep = (key, value, displayValue) => {
    addMsg('user', displayValue || value);
    setUserData(prev => ({ ...prev, [key]: value }));
    advanceBot(step + 1);
  };

  const advanceBot = (newStep) => {
    setStep(newStep);
    setTimeout(() => {
      if (newStep === 1) addMsg('bot', t.askAge);
      if (newStep === 2) addMsg('bot', t.askIncome);
      if (newStep === 3) addMsg('bot', t.askCategory);
      if (newStep === 4) addMsg('bot', t.askOccupation);
      if (newStep === 5) {
         addMsg('bot', "✅ धन्यवाद! (Thank you!)");
         onSubmit(userData);
      }
    }, 400); // reduced delay for snappy feel
  };

  const ageOptions = [
    { label: "18–25", val: 22 },
    { label: "25–40", val: 30 },
    { label: "40–60", val: 50 },
    { label: "60+", val: 65 }
  ];

  const occOptions = [
    { label: "👨‍🌾 किसान", sub: "(Farmer)", val: "Farmer" },
    { label: "🎓 विद्यार्थी", sub: "(Student)", val: "Student" },
    { label: "💼 व्यापारी", sub: "(Business)", val: "Business" },
    { label: "❌ बेरोजगार", sub: "(Job Seeker)", val: "Unemployed" }
  ];

  const incOptions = [
    { label: "कम (Low)", sub: "< ₹1 Lakh", val: 50000 },
    { label: "मध्यम (Med)", sub: "₹1L - 2.5L", val: 150000 },
    { label: "औसत (Avg)", sub: "₹2.5L - 5L", val: 400000 },
    { label: "अधिक (High)", sub: "> ₹5 Lakh", val: 800000 }
  ];

  return (
    <div className="bg-white rounded-[2rem] shadow-xl flex flex-col h-[65vh] border-2 border-brand-100 overflow-hidden">
      
      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
            <div className={`py-4 px-6 max-w-[85%] sm:max-w-[75%] rounded-3xl text-2xl font-bold shadow-sm leading-tight tracking-tight ${
               m.sender === 'user' 
                ? 'bg-brand-600 text-white rounded-br-none' 
                : 'bg-white text-gray-800 border-[3px] border-brand-100 rounded-bl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-fade-in">
             <div className="bg-white text-brand-600 border-[3px] border-brand-200 py-4 px-6 rounded-3xl rounded-bl-none text-2xl font-bold flex items-center gap-3">
               <div className="w-6 h-6 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
               तैयार हो रहा है...
             </div>
          </div>
        )}
        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="border-t-[3px] border-brand-50 p-4 sm:p-6 bg-white shrink-0 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] z-10 transition-all">
        
        {step === 0 && (
          <button onClick={() => advanceBot(1)} className="btn-primary py-6 text-3xl mx-auto shadow-brand-500/30 w-full sm:w-auto px-12">
            {t.startBtn}
          </button>
        )}

        {step === 1 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 animate-fade-in-up">
            {ageOptions.map(opt => (
              <button key={opt.val} onClick={() => nextStep('age', opt.val, `${opt.label} साल`)} className="btn-secondary py-5">
                {opt.label}
              </button>
            ))}
            <button onClick={() => nextStep('age', null, t.skip)} className="col-span-2 lg:col-span-4 bg-gray-100 py-3 rounded-2xl text-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors">
               {t.skip}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-fade-in-up">
            {incOptions.map(inc => (
              <button key={inc.val} onClick={() => nextStep('income', inc.val, inc.label)} className="bg-white border-[3px] border-brand-100 text-gray-800 font-bold py-4 rounded-2xl shadow-sm hover:border-brand-300 transition-colors flex flex-col items-center justify-center active:scale-95">
                <span className="text-2xl">{inc.label}</span>
                <span className="text-sm font-semibold text-gray-500 mt-1">{inc.sub}</span>
              </button>
            ))}
            <button onClick={() => nextStep('income', null, t.skip)} className="col-span-2 bg-gray-100 py-3 rounded-2xl text-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors mt-2">
               {t.skip}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-fade-in-up">
            {['SC', 'ST', 'OBC', 'General'].map(cat => (
              <button key={cat} onClick={() => nextStep('category', cat, cat)} className="btn-secondary py-5 text-2xl">
                {cat}
              </button>
            ))}
            <button onClick={() => nextStep('category', null, t.skip)} className="col-span-2 bg-gray-100 py-3 rounded-2xl text-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors mt-2">
               {t.skip}
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-fade-in-up">
            {occOptions.map(occ => (
              <button key={occ.val} onClick={() => nextStep('occupation', occ.val, occ.label)} className="bg-white border-[3px] border-brand-100 text-gray-800 font-bold py-4 rounded-2xl shadow-sm hover:border-brand-300 transition-colors flex flex-col items-center justify-center active:scale-95">
                <span className="text-2xl sm:text-3xl">{occ.label}</span>
                <span className="text-sm font-semibold text-gray-500 mt-1">{occ.sub}</span>
              </button>
            ))}
             <button onClick={() => nextStep('occupation', null, t.skip)} className="col-span-2 bg-gray-100 py-3 rounded-2xl text-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors mt-2">
               {t.skip}
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
