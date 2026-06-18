import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Video, Megaphone, Camera, Smartphone, Shirt, Sparkles, ArrowUpRight } from 'lucide-react';

const MagneticCard = ({ service, index, inView }) => {
  const Icon = service.icon;
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 150, damping: 22 });
  const y = useSpring(rawY, { stiffness: 150, damping: 22 });
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    rawX.set(mouseX * 0.15);
    rawY.set(mouseY * 0.15);
    rotateX.set(-mouseY / 20);
    rotateY.set(mouseX / 20);
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -10 }}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className="relative group cursor-pointer h-full"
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
        className="relative bg-[#111111] rounded-2xl p-8 overflow-hidden z-10 h-full"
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
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
          style={{
            width: '55%',
            background: 'linear-gradient(105deg, transparent 20%, rgba(255,47,146,0.22) 45%, rgba(255,210,235,0.12) 55%, transparent 75%)',
            transform: 'skewX(-12deg)',
          }}
        />

        {/* Ambient top-right glow */}
        <motion.div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,47,146,0.18) 0%, transparent 70%)' }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1.1 : 0.8 }}
          transition={{ duration: 0.5 }}
        />

        {/* Arrow icon */}
        <motion.div
          className="absolute top-6 right-6 text-[#FF2F92] z-30"
          animate={{ opacity: isHovered ? 1 : 0, rotate: isHovered ? 0 : -45 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight size={24} />
        </motion.div>

        {/* Icon */}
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

        <motion.h3
          className="font-display text-2xl font-bold mb-3 relative z-10"
          animate={{ color: isHovered ? '#FF2F92' : '#F2F2F2' }}
          transition={{ duration: 0.3 }}
        >
          {service.title}
        </motion.h3>

        <p className="text-[#F2F2F2]/60 text-sm leading-relaxed relative z-10">
          {service.description}
        </p>

        {/* Bottom accent */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#FF2F92] to-[#A3165E]"
          initial={{ width: '0%' }}
          animate={{ width: isHovered ? '100%' : '0%' }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
    </motion.div>
  );
};

export const Services = () => {
  const sectionRef = useRef(null);
  const [cardsRef, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Label — Servicios
  const labelOpacity = useTransform(scrollYProgress, [0.06, 0.16, 0.36, 0.50], [0, 1, 1, 0]);
  const labelY      = useTransform(scrollYProgress, [0.06, 0.16, 0.36, 0.50], [60, 0, 0, -50]);

  // H2 línea 1
  const line1Opacity = useTransform(scrollYProgress, [0.09, 0.20, 0.36, 0.50], [0, 1, 1, 0]);
  const line1Y       = useTransform(scrollYProgress, [0.09, 0.20, 0.36, 0.50], [80, 0, 0, -65]);

  // H2 línea 2 (gradiente)
  const line2Opacity = useTransform(scrollYProgress, [0.13, 0.24, 0.36, 0.50], [0, 1, 1, 0]);
  const line2Y       = useTransform(scrollYProgress, [0.13, 0.24, 0.36, 0.50], [80, 0, 0, -65]);

  const services = [
    { icon: Video, title: 'Videoclips', description: 'Un espacio con identidad para artistas, directores y productoras.' },
    { icon: Megaphone, title: 'Anuncios de marca', description: 'Ideal para campañas con una estética urbana y visualmente cuidada.' },
    { icon: Camera, title: 'Sesiones de foto', description: 'Sets con textura, profundidad y una imagen con fuerza.' },
    { icon: Smartphone, title: 'Contenido para redes', description: 'Reels, TikToks y branded content con un entorno diferente.' },
    { icon: Shirt, title: 'Moda / Streetwear', description: 'Un espacio para sesiones de moda, drops y proyectos únicos.' },
    { icon: Sparkles, title: 'Producciones personalizadas', description: 'Adaptamos el espacio a las necesidades creativas de cada proyecto.' },
  ];

  return (
    <section ref={sectionRef} id="servicios" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ backgroundPosition: ['0px 0px', '50px 50px'] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#FF2F92 1px, transparent 1px), linear-gradient(90deg, #FF2F92 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          {/* Label */}
          <motion.span
            style={{ opacity: labelOpacity, y: labelY }}
            className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4"
          >
            — Servicios
          </motion.span>

          {/* H2 */}
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 leading-tight">
            <motion.span
              style={{ opacity: line1Opacity, y: line1Y }}
              className="block text-[#F2F2F2]"
            >
              Producciones que encajan
            </motion.span>
            <motion.span
              style={{ opacity: line2Opacity, y: line2Y, backgroundSize: '200% 100%' }}
              className="block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              en La Nave
            </motion.span>
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <MagneticCard key={index} service={service} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};
