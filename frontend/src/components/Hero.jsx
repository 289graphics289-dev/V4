import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Button } from './ui/button';
import { Play, Sparkles } from 'lucide-react';

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Mouse parallax effect
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Multi-layer Background with Parallax */}
      <motion.div
        style={{ y: smoothY, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/20 via-[#050505]/60 to-[#050505] z-10"></div>
        <motion.img
          src="/set2.png"
          alt="La Nave Studio"
          className="w-full h-full object-cover"
          style={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
        />
      </motion.div>

      {/* Animated pink glow orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF2F92]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A3165E]/20 rounded-full blur-3xl"
      />

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#FF2F92] rounded-full"
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
      >
        {/* Eyebrow with animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-flex items-center space-x-2 mb-8 px-6 py-3 border border-[#FF2F92]/50 rounded-full backdrop-blur-xl bg-[#050505]/30 relative overflow-hidden group"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#FF2F92]/0 via-[#FF2F92]/20 to-[#FF2F92]/0"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <Sparkles className="text-[#FF2F92] animate-pulse" size={16} />
          <span className="text-[#FF2F92] text-xs sm:text-sm font-bold tracking-widest uppercase relative z-10">
            VIDEOCLIPS · CAMPAÑAS · FOTO · BRANDED CONTENT
          </span>
        </motion.div>

        {/* Main Title with stagger animation */}
        <motion.div className="mb-6 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-black text-[#F2F2F2] tracking-tight"
          >
            <motion.span
              className="inline-block"
              whileHover={{ scale: 1.05, color: '#FF2F92' }}
              transition={{ duration: 0.3 }}
            >
              LA NAVE
            </motion.span>
            <br />
            <motion.span
              className="inline-block bg-gradient-to-r from-[#F2F2F2] via-[#FF2F92] to-[#F2F2F2] bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0%', '100%', '0%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% 100%',
              }}
            >
              STUDIO
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl sm:text-2xl md:text-3xl text-[#F2F2F2] mb-4 font-light"
        >
          Espacio urbano para videoclips, campañas y contenido audiovisual.
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-base sm:text-lg text-[#F2F2F2]/70 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          4 sets diseñados para producciones con carácter: videoclips, anuncios, editoriales, shootings y contenido de marca.
        </motion.p>

        {/* CTAs with advanced hover effects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => scrollToSection('#sets')}
              className="relative bg-[#FF2F92] hover:bg-[#A3165E] text-white font-bold px-10 py-7 text-lg rounded-xl transition-all duration-300 overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#FF2F92] to-[#A3165E]"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10 flex items-center">
                <Play className="mr-2 group-hover:scale-125 group-hover:rotate-90 transition-transform duration-300" size={20} />
                Ver sets
              </span>
              <motion.div
                className="absolute inset-0 shadow-[0_0_40px_rgba(255,47,146,0.8)]"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => scrollToSection('#contacto')}
              variant="outline"
              className="relative border-2 border-[#F2F2F2] bg-[#050505]/50 backdrop-blur-xl hover:bg-[#F2F2F2] text-[#F2F2F2] hover:text-[#050505] font-bold px-10 py-7 text-lg rounded-xl transition-all duration-300 overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-[#F2F2F2]"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">Reservar ahora</span>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>


      {/* Cinematic bottom gradient line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF2F92] to-transparent"
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};