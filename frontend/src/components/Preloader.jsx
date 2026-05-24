import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 5;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
        >
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{ backgroundPosition: ['0px 0px', '50px 50px'] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage: 'linear-gradient(#FF2F92 1px, transparent 1px), linear-gradient(90deg, #FF2F92 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-12"
          >
            <motion.div
              animate={{
                filter: [
                  'drop-shadow(0 0 20px rgba(255,47,146,0.3))',
                  'drop-shadow(0 0 40px rgba(255,47,146,0.8))',
                  'drop-shadow(0 0 20px rgba(255,47,146,0.3))',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src="/logo.png" alt="La Nave Studio" className="h-32 w-auto" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-64 h-0.5 bg-[#1B1B1B] relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF2F92] to-[#A3165E]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex items-center gap-4 text-[#F2F2F2]/60 font-mono text-sm"
          >
            <span>LOADING</span>
            <span className="text-[#FF2F92] font-bold">{progress.toString().padStart(3, '0')}%</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-12 text-center"
          >
            <p className="text-[#F2F2F2]/40 text-xs tracking-[0.3em] uppercase">
              Espacio urbano · Producción audiovisual
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
