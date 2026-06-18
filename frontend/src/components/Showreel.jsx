import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';

export const Showreel = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const labelOpacity = useTransform(scrollYProgress, [0.06, 0.18, 0.42, 0.54], [0, 1, 1, 0]);
  const labelY       = useTransform(scrollYProgress, [0.06, 0.18, 0.42, 0.54], [60, 0, 0, -50]);
  const line1Opacity = useTransform(scrollYProgress, [0.10, 0.22, 0.42, 0.54], [0, 1, 1, 0]);
  const line1Y       = useTransform(scrollYProgress, [0.10, 0.22, 0.42, 0.54], [80, 0, 0, -65]);
  const line2Opacity = useTransform(scrollYProgress, [0.14, 0.26, 0.42, 0.54], [0, 1, 1, 0]);
  const line2Y       = useTransform(scrollYProgress, [0.14, 0.26, 0.42, 0.54], [80, 0, 0, -65]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={sectionRef} className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.span
            style={{ opacity: labelOpacity, y: labelY }}
            className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4"
          >
            — Showreel
          </motion.span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black leading-tight">
            <motion.span
              style={{ opacity: line1Opacity, y: line1Y }}
              className="block text-[#F2F2F2]"
            >
              Mira lo que
            </motion.span>
            <motion.span
              style={{ opacity: line2Opacity, y: line2Y, backgroundSize: '200% 100%' }}
              className="block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              ocurre aquí
            </motion.span>
          </h2>
        </div>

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
