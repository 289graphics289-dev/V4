import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export const CTA = () => {
  const ref = useRef(null);
  const [inViewRef, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  
  // Logo parallax
  const logoY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.1, 0.9]);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/34XXXXXXXXX', '_blank');
  };

  return (
    <section ref={ref} className="py-32 bg-[#050505] relative overflow-hidden grain-overlay">
      {/* Background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 opacity-20">
        <img src="/set2.png" alt="Background" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/85 to-[#050505]" />

      {/* HUGE Logo watermark with parallax */}
      <motion.div
        style={{ 
          y: logoY,
          rotate: logoRotate,
          scale: logoScale,
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img 
          src="/logo.png" 
          alt="" 
          className="w-[140%] max-w-none h-auto opacity-[0.07] grayscale brightness-200"
        />
      </motion.div>

      {/* Glow effects */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FF2F92]/30 rounded-full blur-3xl"
      />

      {/* Accent lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF2F92] to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF2F92] to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={inViewRef}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex p-4 bg-[#FF2F92]/10 border border-[#FF2F92]/30 rounded-full mb-8 backdrop-blur-sm"
          >
            <Sparkles className="text-[#FF2F92]" size={28} />
          </motion.div>

          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 text-[#F2F2F2] leading-tight">
            ¿Tienes una idea
            <br />
            <motion.span
              className="inline-block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% 100%' }}
            >
              visual en mente?
            </motion.span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-[#F2F2F2]/70 max-w-2xl mx-auto mb-12">
            Haz que tu próximo videoclip, campaña o sesión ocurra en un espacio con identidad.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => scrollToSection('#contacto')}
                className="relative bg-[#FF2F92] hover:bg-[#A3165E] text-white font-bold px-12 py-7 text-lg rounded-xl transition-all duration-300 overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 shadow-[0_0_60px_rgba(255,47,146,0.8)]"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
                <span className="relative z-10 flex items-center">
                  Reservar espacio
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" size={20} />
                </span>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleWhatsApp}
                variant="outline"
                className="border-2 border-[#F2F2F2] bg-[#050505]/50 backdrop-blur-xl hover:bg-[#F2F2F2] text-[#F2F2F2] hover:text-[#050505] font-bold px-12 py-7 text-lg rounded-xl transition-all duration-300 group"
              >
                <MessageCircle className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
                Hablar por WhatsApp
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
