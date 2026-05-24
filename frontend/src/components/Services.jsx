import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Video, Megaphone, Camera, Smartphone, Shirt, Sparkles, ArrowUpRight } from 'lucide-react';

const MagneticCard = ({ service, index, inView }) => {
  const Icon = service.icon;
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    x.set(mouseX * 0.15);
    y.set(mouseY * 0.15);
    rotateX.set(-mouseY / 20);
    rotateY.set(mouseX / 20);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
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
      style={{
        x,
        y,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className="group relative bg-[#111111] border border-[#1B1B1B] rounded-2xl p-8 hover:border-[#FF2F92]/50 transition-colors duration-500 cursor-pointer overflow-hidden"
    >
      {/* Animated background on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#FF2F92]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Spotlight effect */}
      <motion.div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: isHovered
            ? `radial-gradient(400px circle at ${x.get() + 150}px ${y.get() + 150}px, rgba(255,47,146,0.3), transparent 40%)`
            : 'transparent',
        }}
      />

      {/* Arrow icon */}
      <motion.div
        className="absolute top-6 right-6 text-[#FF2F92] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{ rotate: isHovered ? 0 : -45 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowUpRight size={24} />
      </motion.div>

      {/* Icon */}
      <motion.div
        className="mb-6 inline-flex p-4 bg-[#1B1B1B] rounded-xl group-hover:bg-[#FF2F92]/10 transition-all duration-300 relative"
        animate={{ rotate: isHovered ? [0, -10, 10, 0] : 0 }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="text-[#FF2F92]" size={32} />
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-[#FF2F92]"
          initial={{ scale: 1, opacity: 0 }}
          animate={{
            scale: isHovered ? [1, 1.4] : 1,
            opacity: isHovered ? [0.5, 0] : 0,
          }}
          transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
        />
      </motion.div>

      <h3 className="font-display text-2xl font-bold mb-3 text-[#F2F2F2] relative z-10">
        {service.title}
      </h3>

      <p className="text-[#F2F2F2]/60 text-sm leading-relaxed relative z-10">
        {service.description}
      </p>

      {/* Bottom accent */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#FF2F92] to-[#A3165E]"
        initial={{ width: '0%' }}
        animate={{ width: isHovered ? '100%' : '0%' }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
};

export const Services = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    { icon: Video, title: 'Videoclips', description: 'Un espacio con identidad para artistas, directores y productoras.' },
    { icon: Megaphone, title: 'Anuncios de marca', description: 'Ideal para campañas con una estética urbana y visualmente cuidada.' },
    { icon: Camera, title: 'Sesiones de foto', description: 'Sets con textura, profundidad y una imagen con fuerza.' },
    { icon: Smartphone, title: 'Contenido para redes', description: 'Reels, TikToks y branded content con un entorno diferente.' },
    { icon: Shirt, title: 'Editorial / Streetwear', description: 'Perfecto para moda, sneakers, lifestyle y cultura visual contemporánea.' },
    { icon: Sparkles, title: 'Producciones personalizadas', description: 'Adaptamos el espacio a las necesidades creativas de cada proyecto.' },
  ];

  return (
    <section id="servicios" className="py-32 bg-[#050505] relative overflow-hidden">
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
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4"
          >
            — Servicios
          </motion.span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 text-[#F2F2F2] leading-tight">
            Producciones que encajan
            <br />
            <span className="bg-gradient-to-r from-[#FF2F92] to-[#A3165E] bg-clip-text text-transparent">
              en La Nave
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <MagneticCard key={index} service={service} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};
