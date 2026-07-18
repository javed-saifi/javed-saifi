"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    
    // Simulate complex assets loading
    const interval = setInterval(() => {
      // Linear slowdown near 75-90% to feel authentic
      const increment =
        currentProgress < 50
          ? Math.floor(Math.random() * 8) + 4
          : currentProgress < 85
          ? Math.floor(Math.random() * 4) + 1
          : Math.floor(Math.random() * 2) + 1;

      currentProgress = Math.min(100, currentProgress + increment);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait for curtain wipe transition
        }, 500); // hold 100% for a brief moment
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between p-8 md:p-16 bg-[#09090B] text-white"
        >
          {/* Top Info */}
          <div className="flex justify-between items-center text-xs tracking-[0.2em] text-zinc-500 font-medium">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              PORTFOLIO 2026
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              JAVED SAIFI
            </motion.span>
          </div>

          {/* Middle Typography */}
          <div className="flex flex-col items-start gap-4">
            <div className="overflow-hidden">
              <motion.h1 
                initial={{ y: 150 }} 
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tight text-white flex flex-col sm:flex-row gap-0 sm:gap-4"
              >
                <span>JAVED</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">SAIFI</span>
              </motion.h1>
            </div>
            
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="text-sm md:text-base tracking-[0.15em] text-zinc-400 uppercase font-sans font-light"
              >
                Senior Shopify Frontend Architect & ADA compliance expert
              </motion.p>
            </div>
          </div>

          {/* Bottom Counters */}
          <div className="flex flex-col gap-6 w-full">
            <div className="flex justify-between items-end">
              <div className="h-[2px] bg-zinc-800 w-[60%] sm:w-[80%] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                />
              </div>
              <motion.span 
                className="text-5xl sm:text-7xl font-display font-light text-white tracking-widest tabular-nums w-[100px] text-right"
              >
                {progress}
                <span className="text-xl sm:text-2xl text-zinc-500 font-sans">%</span>
              </motion.span>
            </div>
            
            <div className="flex justify-between text-xs tracking-wider text-zinc-500">
              <span>LOADING SYSTEMS</span>
              <span>DEV.SHOPIFY.LIQUID</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
