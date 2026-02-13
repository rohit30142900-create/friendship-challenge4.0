
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Heart, ChevronRight, Sparkles, Ghost, Star, MessageSquareQuote } from 'lucide-react';
import confetti from 'canvas-confetti';

const SECRET_KEY = "forever";

const App: React.FC = () => {
  const [stage, setStage] = useState<'locked' | 'announcement'>('locked');
  const [inputKey, setInputKey] = useState("");
  const [error, setError] = useState(false);
  const [showDeepNote, setShowDeepNote] = useState(false);

  const handleUnlock = () => {
    if (inputKey.toLowerCase() === SECRET_KEY) {
      setError(false);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#8b5cf6', '#6366f1', '#f472b6']
      });
      setStage('announcement');
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleDeepReveal = () => {
    setShowDeepNote(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#a855f7', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center overflow-x-hidden text-slate-200 bg-[#020617]">
      {/* Background Ambience */}
      <div className="bg-glow top-[-10%] left-[-5%] opacity-30" />
      <div className="bg-glow bottom-[-10%] right-[-5%] opacity-30" style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)' }} />

      {/* Floating Emojis Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <motion.div 
          animate={{ y: [-20, 20], x: [-10, 10] }} 
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
          className="absolute top-[10%] left-[10%] text-4xl"
        >
          ✨
        </motion.div>
        <motion.div 
          animate={{ y: [20, -20], x: [10, -10] }} 
          transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
          className="absolute bottom-[20%] right-[15%] text-4xl"
        >
          😌
        </motion.div>
        <motion.div 
          animate={{ rotate: [0, 360] }} 
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="absolute top-[40%] right-[10%] text-2xl"
        >
          ☁️
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {stage === 'locked' && (
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-md px-8 text-center"
          >
            <div className="mb-8 flex justify-center">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="p-6 rounded-[2.5rem] bg-violet-600/10 border border-violet-500/20 backdrop-blur-2xl shadow-2xl"
              >
                <Lock className="text-violet-400" size={60} />
              </motion.div>
            </div>
            <h1 className="text-4xl font-serif mb-4 tracking-tight text-white font-bold">Friendship Message Vault</h1>
            <p className="text-slate-400 mb-12 font-light tracking-wide italic">"Access restricted. Key required."</p>
            
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Enter Secret Key"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                className={`w-full bg-slate-900/40 border-2 ${error ? 'border-red-500/50' : 'border-white/5'} focus:border-violet-500/50 rounded-2xl py-5 px-6 text-center text-xl transition-all outline-none backdrop-blur-md shadow-inner text-white placeholder:text-slate-600`}
              />
              <AnimatePresence>
                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0 }}
                    className="text-red-400 mt-4 text-sm font-medium"
                  >
                    Incorrect Key. Try "forever".
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={handleUnlock}
              className="mt-8 glow-btn w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-400 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl text-white"
            >
              Open Message <ChevronRight size={22} />
            </button>
          </motion.div>
        )}

        {stage === 'announcement' && (
          <motion.div
            key="announcement"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 w-full max-w-4xl px-6 py-20 flex flex-col items-center"
          >
            {/* Header Section */}
            <motion.header 
              initial={{ y: -50 }}
              animate={{ y: 0 }}
              className="text-center mb-16 w-full"
            >
              <div className="flex justify-center items-center gap-4 mb-4">
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>⚡</motion.span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">Official Friendship Announcement</h2>
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>⚡</motion.span>
              </div>
              <p className="text-xl md:text-2xl text-violet-400 font-medium italic">"Certified Important Human Detected 😌"</p>
              
              <div className="w-48 h-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 mx-auto rounded-full mt-8 mb-12 opacity-50" />
            </motion.header>

            {/* Main Section - Playful */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full glass-card p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-2xl mb-12 text-center"
            >
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light italic">
                “You may be dramatic sometimes... You send long emotional messages... <br />
                but still... <span className="text-fuchsia-400 font-bold">friend ho toh tum hi ho 😂</span>.<br />
                Remember, <span className="text-violet-400 font-bold italic underline">Friendship &gt; Ego</span>, always.”
              </p>
            </motion.div>

            {/* Apology Part 1 */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="max-w-2xl text-center space-y-6 mb-16"
            >
              <h3 className="text-3xl font-serif text-white italic">Sonali,</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Maybe I didn’t understand things properly at that time.<br />
                Maybe I reacted with ego instead of understanding.<br />
                But I realise now that I hurt you, and I take responsibility for that.<br />
                <span className="text-violet-400 font-semibold text-2xl mt-4 block">I’m sorry.</span>
              </p>
            </motion.div>

            {/* Reveal Button for Deep Note */}
            {!showDeepNote ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDeepReveal}
                className="px-12 py-5 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/30 hover:bg-violet-600/30 rounded-full text-xl font-bold transition-all shadow-xl flex items-center gap-4 group text-white mb-20"
              >
                Unlock Secret Message 😏 <Sparkles className="group-hover:scale-125 transition-transform text-yellow-400" />
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-10 md:p-16 rounded-[4rem] border border-white/10 shadow-[0_0_80px_rgba(139,92,246,0.15)] mb-20 relative overflow-hidden"
              >
                <div className="absolute top-8 right-8 text-violet-500/20">
                  <MessageSquareQuote size={120} />
                </div>
                
                <div className="relative z-10 space-y-8 text-left md:text-center text-slate-300 leading-relaxed text-lg italic font-light">
                  <p className="text-2xl text-white font-serif not-italic font-bold mb-4">Sonali,</p>
                  
                  <p>I don’t want this page to make you feel pressured, emotional, or uncomfortable. I just wanted to say something calmly and honestly.</p>
                  
                  <p>If I ever hurt you — through my words, my silence, or my ego — I’m sorry. Not because I want sympathy, but because I value what we had more than my pride.</p>
                  
                  <p>You were never “just someone.” You were someone important in my life — and that doesn’t disappear because of misunderstandings.</p>
                  
                  <p>I don’t expect anything. I don’t demand anything. I just wanted you to know that I respect you, and I genuinely wish you peace and happiness.</p>
                  
                  <p>Friendship doesn’t always mean constant talking. Sometimes it just means quietly wishing the best for someone.</p>
                  
                  <div className="pt-8 border-t border-white/5">
                    <p className="text-xl text-white font-medium mb-1">Take care, Sonali.</p>
                    <p className="text-sm uppercase tracking-widest text-violet-500 font-bold">No pressure. No expectations. Just respect.</p>
                    <p className="mt-6 text-fuchsia-400 font-serif text-2xl">– Rohit</p>
                  </div>
                </div>
              </motion.div>
            )}

            <footer className="mt-20 pt-16 border-t border-white/5 text-center w-full">
              <div className="flex justify-center gap-8 mb-10 opacity-20">
                <Ghost size={32} />
                <Heart size={32} className="text-fuchsia-500" />
                <Star size={32} className="text-yellow-400" />
              </div>
              <p className="text-slate-600 text-[10px] uppercase tracking-[0.4em] italic font-bold">
                “Made with 10% coding and 90% overthinking 😆”
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
