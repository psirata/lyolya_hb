/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';

const steps = [
  "🎂",
  "С каждым",
  "днём",
  "самой",
  "прелестной",
  "Лёлии!"
];

export default function App() {
  const [step, setStep] = useState(0);
  const [kusTaps, setKusTaps] = useState(0);
  const [kusBounce, setKusBounce] = useState(0);

  const handleTap = useCallback(() => {
    if (step < 5) {
      setStep(prev => prev + 1);
    } else if (step === 5) {
      setStep(6);
    } else if (step === 7) {
      if (kusTaps < 3) {
        setKusTaps(prev => prev + 1);
        setKusBounce(prev => prev + 1);
        triggerHearts();
      } else {
        setStep(0);
        setKusTaps(0);
      }
    }
  }, [step, kusTaps]);

  useEffect(() => {
    if (step === 6) {
      const timer = setTimeout(() => {
        setStep(7);
        triggerKusConfetti();
      }, 600); // Create a brief moment of intriguing emptiness
      return () => clearTimeout(timer);
    }
  }, [step]);

  const triggerKusConfetti = () => {
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    
    // Premium pastel and gold colors
    const colors = ['#FFD700', '#FFB6C1', '#FFFACD', '#E6E6FA', '#FBBF24'];

    confetti({
      ...defaults,
      particleCount: 150,
      colors: colors,
      scalar: 1.2,
      origin: { y: 0.5 }
    });
  };

  const triggerHearts = () => {
    try {
      const heart = confetti.shapeFromText({ text: '💖', scalar: 2 });
      
      confetti({
        particleCount: 12,
        scalar: 2,
        spread: 60,
        startVelocity: 35,
        origin: { y: 0.6 },
        shapes: [heart],
        colors: ['#ff0000'],
        disableForReducedMotion: true
      });
    } catch (e) {
      // Fallback if shapeFromText is not supported in this version
      confetti({
        particleCount: 20,
        spread: 50,
        startVelocity: 30,
        origin: { y: 0.6 },
        colors: ['#FF1493', '#FF69B4', '#FFC0CB']
      });
    }
  };

  return (
    <div 
      className="h-[100dvh] w-full flex items-center justify-center bg-zinc-950 overflow-hidden relative cursor-pointer select-none font-sans"
      onClick={handleTap}
    >
      {/* Soft breathing background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 to-zinc-950 animate-pulse-slow pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {step < 6 && (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-10 text-center px-6"
          >
            {step === 0 ? (
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }} 
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="text-8xl md:text-9xl drop-shadow-2xl"
              >
                {steps[step]}
              </motion.div>
            ) : (
              <h1 className="text-5xl md:text-7xl font-light tracking-wide text-zinc-100 drop-shadow-lg">
                {steps[step]}
              </h1>
            )}
          </motion.div>
        )}

        {step === 7 && (
          <motion.div
            key="kus"
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ type: "spring", damping: 12, stiffness: 100 }}
            className="relative z-10 text-center px-4"
          >
            <motion.h1 
              key={kusBounce}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 0.8, 1.3, 1] }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-7xl md:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-br from-yellow-200 via-yellow-400 to-amber-600 drop-shadow-[0_0_25px_rgba(251,191,36,0.3)] tracking-tighter"
            >
              КУСЬ
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
