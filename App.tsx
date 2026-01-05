
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake } from './components/Cake';
import { FireworkCanvas } from './components/FireworkCanvas';
import { FloatingBalloon } from './components/FloatingBalloon';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const triggerCelebration = useCallback(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setIsStarted(true);
      setTimeout(() => {
        setShowContent(true);
        triggerCelebration();
      }, 800);
    }
  };

  const handleScreenClick = () => {
    if (isStarted) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-950 text-white overflow-hidden flex items-center justify-center relative cursor-pointer"
      onClick={handleScreenClick}
    >
      <AnimatePresence mode="wait">
        {!isStarted ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="z-20 w-full max-w-md p-8 text-center"
          >
            <div className="mb-8">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl mb-4"
              >
                🎁
              </motion.div>
              <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                A Special Surprise Awaits
              </h1>
              <p className="text-slate-400">Please tell us your name to begin...</p>
            </div>

            <form onSubmit={handleStart} className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-slate-700 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 text-xl text-center transition-all shadow-xl"
                autoFocus
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl text-xl font-bold shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-all"
              >
                Start Celebration 🎉
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 flex flex-col items-center justify-center z-10"
          >
            {/* Background Effects */}
            <FireworkCanvas />
            
            {/* Floating Balloons */}
            {[...Array(12)].map((_, i) => (
              <FloatingBalloon 
                key={i} 
                delay={i * 1.5} 
                left={`${Math.random() * 100}%`} 
              />
            ))}

            <AnimatePresence>
              {showContent && (
                <div className="flex flex-col items-center justify-center p-4 max-w-4xl w-full text-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-pink-200 via-pink-400 to-purple-500 drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
                      Happy Birthday <br/>
                      <span className="font-cursive text-7xl md:text-9xl mt-4 block">{name}!</span>
                    </h2>
                  </motion.div>

                  <Cake name={name} />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="mt-8 space-y-4 px-6"
                  >
                    <p className="text-xl md:text-2xl text-pink-100/90 font-light leading-relaxed italic">
                      "On this magical day, may your heart be filled with as much joy 
                      as you bring into the lives of everyone around you. 
                      You are a gift to this world."
                    </p>
                    <div className="flex justify-center space-x-2 text-pink-400">
                      <span className="animate-bounce">✨</span>
                      <span className="animate-bounce delay-100">❤️</span>
                      <span className="animate-bounce delay-200">✨</span>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Click Hint */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="absolute bottom-8 text-slate-500 uppercase tracking-widest text-xs"
            >
              Tap anywhere for more magic
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Audio Hint (Silent UI) */}
      <div className="fixed top-4 right-4 z-50">
        <div className="flex space-x-1">
          {[1,2,3,4].map(i => (
            <motion.div 
              key={i}
              animate={{ height: isStarted ? [4, 16, 4] : 4 }}
              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              className="w-1 bg-pink-500/50 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
