import React, { useState, useEffect, useRef } from 'react';

export default function ChatFlow({ onSubmit, loading, language }) {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [userData, setUserData] = useState({
    age: null, income: null, category: null, occupation: null, state: 'all'
  });
  const bottomRef = useRef(null);

  const texts = {
    Hindi: {
      welcome: "नमस्ते! मैं जनसहायक AI हूँ। 1 मिनट में आपके लिए सही सरकारी योजना ढूंढूँगा।",
      startBtn: "🚀 शुरू करें",
      askAge: "आपकी उम्र (Age) क्या है?",
      askIncome: "आपकी सालाना आय (Yearly Income)?",
      askCategory: "आप किस वर्ग (Category) से हैं?",
      askOccupation: "आप क्या काम करते हैं (Occupation)?",
      skip: "⏭️ छोड़ें"
    },
    Hinglish: {
      welcome: "Namaste! Main JanSahayak AI hoon. 1 min me best scheme dhundhunga.",
      startBtn: "🚀 Start",
      askAge: "Aapki umar (Age) kya hai?",
      askIncome: "Aapki saalana income?",
      askCategory: "Aapki category (SC/ST/OBC/General)?",
      askOccupation: "Aap kya kaam karte hain?",
      skip: "⏭️ Skip"
    }
  };
  const t = texts[language] || texts.Hindi;

  useEffect(() => {
    setMessages([{ sender: 'bot', text: t.welcome }]);
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step, typing]);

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
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      if (newStep === 1) addMsg('bot', t.askAge);
      if (newStep === 2) addMsg('bot', t.askIncome);
      if (newStep === 3) addMsg('bot', t.askCategory);
      if (newStep === 4) addMsg('bot', t.askOccupation);
      if (newStep === 5) {
        addMsg('bot', "✅ धन्यवाद! आपकी योजनाएं ढूंढ रहा हूँ...");
        onSubmit(userData);
      }
    }, 800);
  };

  const ageOptions = [
    { label: "18–25", val: 22 },
    { label: "25–40", val: 30 },
    { label: "40–60", val: 50 },
    { label: "60+", val: 65 }
  ];

  const occOptions = [
    { label: "👨‍🌾 किसान", sub: "Farmer", val: "Farmer" },
    { label: "🎓 विद्यार्थी", sub: "Student", val: "Student" },
    { label: "💼 व्यापारी", sub: "Business", val: "Business" },
    { label: "❌ बेरोजगार", sub: "Job Seeker", val: "Unemployed" }
  ];

  const incOptions = [
    { label: "कम (Low)", sub: "< ₹1L", val: 50000 },
    { label: "मध्यम (Med)", sub: "₹1L-2.5L", val: 150000 },
    { label: "औसत (Avg)", sub: "₹2.5L-5L", val: 400000 },
    { label: "अधिक (High)", sub: "> ₹5L", val: 800000 }
  ];

  const OptionBtn = ({ onClick, children, sub, className = '' }) => (
    <button onClick={onClick}
      className={`bg-white/5 border border-white/10 text-gray-200 font-bold py-4 rounded-2xl hover:bg-brand-500/15 hover:border-brand-400/30 hover:text-white transition-all duration-300 active:scale-95 flex flex-col items-center justify-center gap-1 ${className}`}>
      <span className="text-lg">{children}</span>
      {sub && <span className="text-xs font-medium text-gray-500">{sub}</span>}
    </button>
  );

  return (
    <div className="glass-card flex flex-col h-[65vh] overflow-hidden">
      
      {/* Chat Header */}
      <div className="px-5 py-3 border-b border-white/10 flex items-center gap-3 bg-white/[0.03]">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm shadow-lg">
          🤖
        </div>
        <div>
          <div className="text-sm font-bold text-white">JanSahayak AI</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Online
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
            <div className={`py-3 px-5 max-w-[85%] sm:max-w-[75%] rounded-2xl text-base font-semibold leading-relaxed ${
              m.sender === 'user'
                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-br-sm shadow-lg shadow-brand-500/20'
                : 'bg-white/10 text-gray-200 border border-white/10 rounded-bl-sm'
            }`}>
              {m.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {typing && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white/10 border border-white/10 py-3 px-5 rounded-2xl rounded-bl-sm text-brand-400 typing-dots">
              <span /><span /><span />
            </div>
          </div>
        )}

        {loading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white/10 border border-white/10 py-3 px-5 rounded-2xl rounded-bl-sm text-brand-400 flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-brand-400/30 border-t-brand-400 rounded-full animate-spin" />
              <span className="font-semibold text-sm">योजनाएं ढूंढ रहा है...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} className="h-2" />
      </div>

      {/* Input Area */}
      <div className="border-t border-white/10 p-4 sm:p-5 bg-white/[0.03] shrink-0">
        
        {step === 0 && (
          <button onClick={() => advanceBot(1)} className="btn-primary w-full py-5 text-xl">
            {t.startBtn}
          </button>
        )}

        {step === 1 && (
          <div className="space-y-2 animate-fade-in-up">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {ageOptions.map(opt => (
                <OptionBtn key={opt.val} onClick={() => nextStep('age', opt.val, `${opt.label} साल`)}>
                  {opt.label}
                </OptionBtn>
              ))}
            </div>
            <button onClick={() => nextStep('age', null, t.skip)} className="w-full py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-all">
              {t.skip}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-2">
              {incOptions.map(inc => (
                <OptionBtn key={inc.val} onClick={() => nextStep('income', inc.val, inc.label)} sub={inc.sub}>
                  {inc.label}
                </OptionBtn>
              ))}
            </div>
            <button onClick={() => nextStep('income', null, t.skip)} className="w-full py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-all">
              {t.skip}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-2 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-2">
              {['SC', 'ST', 'OBC', 'General'].map(cat => (
                <OptionBtn key={cat} onClick={() => nextStep('category', cat, cat)}>
                  {cat}
                </OptionBtn>
              ))}
            </div>
            <button onClick={() => nextStep('category', null, t.skip)} className="w-full py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-all">
              {t.skip}
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-2 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-2">
              {occOptions.map(occ => (
                <OptionBtn key={occ.val} onClick={() => nextStep('occupation', occ.val, occ.label)} sub={occ.sub}>
                  {occ.label}
                </OptionBtn>
              ))}
            </div>
            <button onClick={() => nextStep('occupation', null, t.skip)} className="w-full py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-all">
              {t.skip}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
