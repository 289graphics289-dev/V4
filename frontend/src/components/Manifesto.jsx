import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Eye, Clapperboard, Film } from 'lucide-react';

const FeatureCard = ({ feature, index }) => {
  const cardRef = useRef(null);
  const Icon = feature.icon;
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rotateX.set(-((y - rect.height / 2) / 14));
    rotateY.set((x - rect.width / 2) / 14);
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group h-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '900px',
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Glowing animated border */}
      <motion.div
        className="absolute -inset-[1.5px] rounded-2xl pointer-events-none"
        animate={{
          opacity: isHovered ? 1 : 0,
          boxShadow: isHovered
            ? '0 0 25px rgba(255,47,146,0.45), 0 0 60px rgba(255,47,146,0.18)'
            : '0 0 0px transparent',
        }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'linear-gradient(135deg, #FF2F92 0%, #A3165E 50%, #FF2F92 100%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Card body */}
      <motion.div
        className="relative bg-[#111111] rounded-2xl p-10 h-full overflow-hidden z-10"
        animate={{
          border: isHovered ? '1px solid transparent' : '1px solid #1B1B1B',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Mouse-tracked spotlight */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,47,146,0.14), transparent 68%)`,
          }}
        />

        {/* Shine sweep */}
        <motion.div
          className="absolute top-0 bottom-0 pointer-events-none z-20"
          initial={{ left: '-70%' }}
          animate={isHovered ? { left: '170%' } : { left: '-70%' }}
          transition={{
            duration: 0.65,
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{
            width: '55%',
            background:
              'linear-gradient(105deg, transparent 20%, rgba(255,47,146,0.22) 45%, rgba(255,210,235,0.12) 55%, transparent 75%)',
            transform: 'skewX(-12deg)',
          }}
        />

        {/* Top-right ambient glow */}
        <motion.div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,47,146,0.18) 0%, transparent 70%)' }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1.1 : 0.8 }}
          transition={{ duration: 0.5 }}
        />

        {/* Icon wrapper */}
        <motion.div
          className="mb-6 inline-flex p-4 rounded-xl relative z-10"
          animate={{
            backgroundColor: isHovered ? 'rgba(255,47,146,0.18)' : 'rgba(27,27,27,1)',
            scale: isHovered ? 1.08 : 1,
            boxShadow: isHovered
              ? '0 0 20px rgba(255,47,146,0.35), inset 0 0 12px rgba(255,47,146,0.1)'
              : '0 0 0px transparent',
          }}
          transition={{ duration: 0.35 }}
        >
          <Icon className="text-[#FF2F92]" size={32} />

          {/* Pulse rings */}
          <AnimatePresence>
            {isHovered && !shouldReduceMotion && (
              <>
                <motion.div
                  key="pulse-1"
                  className="absolute inset-0 rounded-xl border border-[#FF2F92]"
                  animate={{ scale: [1, 1.325, 1.65], opacity: [0, 0.6, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut', times: [0, 0.5, 1] }}
                />
                <motion.div
                  key="pulse-2"
                  className="absolute inset-0 rounded-xl border border-[#FF2F92]"
                  animate={{ scale: [1, 1.325, 1.65], opacity: [0, 0.6, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut', times: [0, 0.5, 1], delay: 0.7 }}
                />
              </>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Title */}
        <motion.h3
          className="font-display text-2xl sm:text-3xl font-bold mb-4 relative z-10"
          animate={{ color: isHovered ? '#FF2F92' : '#F2F2F2' }}
          transition={{ duration: 0.3 }}
        >
          {feature.title}
        </motion.h3>

        {/* Description */}
        <p className="text-[#F2F2F2]/70 leading-relaxed relative z-10">
          {feature.description}
        </p>

        {/* Bottom accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px]"
          style={{
            background: 'linear-gradient(90deg, #FF2F92, #FF80C0, #A3165E)',
          }}
          initial={{ width: '0%' }}
          animate={{ width: isHovered ? '100%' : '0%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
};

export const Manifesto = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const labelOpacity = useTransform(scrollYProgress, [0.18, 0.30, 0.48, 0.60], [0, 1, 1, 0]);
  const labelY = useTransform(scrollYProgress, [0.18, 0.30, 0.48, 0.60], [70, 0, 0, -60]);

  const line1Opacity = useTransform(scrollYProgress, [0.22, 0.34, 0.48, 0.60], [0, 1, 1, 0]);
  const line1Y = useTransform(scrollYProgress, [0.22, 0.34, 0.48, 0.60], [90, 0, 0, -75]);

  const line2Opacity = useTransform(scrollYProgress, [0.26, 0.38, 0.48, 0.60], [0, 1, 1, 0]);
  const line2Y = useTransform(scrollYProgress, [0.26, 0.38, 0.48, 0.60], [90, 0, 0, -75]);

  const paraOpacity = useTransform(scrollYProgress, [0.30, 0.42, 0.50, 0.62], [0, 1, 1, 0]);
  const paraY = useTransform(scrollYProgress, [0.30, 0.42, 0.50, 0.62], [70, 0, 0, -60]);

  const cardsOpacity = useTransform(scrollYProgress, [0.36, 0.50, 0.58, 0.72], [0, 1, 1, 0]);
  const cardsY = useTransform(scrollYProgress, [0.36, 0.50, 0.58, 0.72], [80, 0, 0, -65]);

  const features = [
    { icon: Eye, title: 'Estética urbana', description: 'Espacios con identidad visual, textura y una atmósfera que suma a cámara.' },
    { icon: Clapperboard, title: 'Producción versátil', description: 'Ideal para artistas, creativos, marcas, productoras y campañas audiovisuales.' },
    { icon: Film, title: 'Cuatro sets, múltiples narrativas', description: 'Cuatro escenarios distintos para adaptar cada proyecto a su lenguaje visual.' },
  ];

  return (
    <section ref={sectionRef} id="manifesto" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Ambient blobs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05], x: [0, 50, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF2F92]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.3, 1, 1.3], opacity: [0.05, 0.15, 0.05], x: [0, -50, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#A3165E]/20 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-8 leading-tight">
            <motion.span
              style={{ opacity: line1Opacity, y: line1Y }}
              className="block text-[#F2F2F2]"
            >
              No es solo un estudio.
            </motion.span>
            <motion.span
              style={{ opacity: line2Opacity, y: line2Y, backgroundSize: '200% 100%' }}
              className="block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              Es una localización con actitud.
            </motion.span>
          </h2>

          <motion.p
            style={{ opacity: paraOpacity, y: paraY }}
            className="text-lg sm:text-xl text-[#F2F2F2]/70 max-w-4xl mx-auto leading-relaxed"
          >
            La Nave Studio es un espacio visual diseñado para producciones que buscan una estética distinta.
            Un entorno urbano con personalidad, preparado para videoclips, campañas, shootings y contenido
            audiovisual donde cada plano necesita presencia, textura y carácter.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          style={{ opacity: cardsOpacity, y: cardsY }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
