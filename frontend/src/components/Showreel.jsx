import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';

export const Showreel = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4">
            — Showreel
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black text-[#F2F2F2] leading-tight">
            Mira lo que
            <br />
            <span className="bg-gradient-to-r from-[#FF2F92] to-[#A3165E] bg-clip-text text-transparent">
              ocurre aquí
            </span>
          </h2>
        </motion.div>

        <motion.div
          style={{ scale, opacity, y }}
          className="relative rounded-3xl overflow-hidden aspect-video group cursor-pointer"
        >
          <img src="/set2.png" alt="Showreel" className="w-full h-full object-cover" />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-[#050505]/60" />

          {/* Play button */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 bg-[#FF2F92] rounded-full"
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 bg-[#FF2F92] rounded-full"
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              />
              <div className="relative w-28 h-28 bg-[#FF2F92] rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(255,47,146,0.6)]">
                <Play className="text-white ml-2" size={48} fill="white" />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom text */}
          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
            <div>
              <p className="text-[#FF2F92] text-xs font-bold tracking-widest uppercase mb-2">
                Próximamente
              </p>
              <p className="text-[#F2F2F2] font-display text-2xl sm:text-3xl font-bold">
                Reel 2025 · La Nave Studio
              </p>
            </div>
            <div className="hidden md:block">
              <span className="text-[#F2F2F2]/60 text-sm font-mono">
                02:34
              </span>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-[#FF2F92]" />
          <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-[#FF2F92]" />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-[#FF2F92]" />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-[#FF2F92]" />
        </motion.div>
      </div>
    </section>
  );
};
