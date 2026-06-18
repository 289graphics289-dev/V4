import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Maximize2 } from 'lucide-react';

export const Sets = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Line 1: "4 sets. 4 escenarios." — enters from bottom, exits to top
  const line1Opacity = useTransform(scrollYProgress, [0.14, 0.24, 0.36, 0.46], [0, 1, 1, 0]);
  const line1Y = useTransform(scrollYProgress, [0.14, 0.24, 0.36, 0.46], [90, 0, 0, -75]);

  // Line 2: "4 formas de contar una historia." — staggered after line1
  const line2Opacity = useTransform(scrollYProgress, [0.17, 0.27, 0.36, 0.46], [0, 1, 1, 0]);
  const line2Y = useTransform(scrollYProgress, [0.17, 0.27, 0.36, 0.46], [90, 0, 0, -75]);

  // Paragraph — staggered after lines
  const paraOpacity = useTransform(scrollYProgress, [0.20, 0.30, 0.38, 0.48], [0, 1, 1, 0]);
  const paraY = useTransform(scrollYProgress, [0.20, 0.30, 0.38, 0.48], [70, 0, 0, -60]);

  // Cards use InView so each card re-animates on scroll-back
  const [cardsRef, cardsInView] = useInView({
    triggerOnce: false,
    threshold: 0.05,
  });

  const sets = [
    {
      id: '01',
      name: 'Industrial',
      description: 'Texturas crudas, estética de nave y una energía visual potente para piezas con fuerza.',
      image: '/set1.jpeg',
      tags: ['Urbano', 'Raw', 'Potente']
    },
    {
      id: '02',
      name: 'Neon Room',
      description: 'Contraste, color y atmósfera nocturna para contenidos con personalidad.',
      image: '/set2.png',
      tags: ['Neón', 'Nocturno', 'Color']
    },
    {
      id: '03',
      name: 'Street Corner',
      description: 'Lenguaje urbano, códigos de calle y un look perfecto para artistas y marcas actuales.',
      image: '/set3.png',
      tags: ['Street', 'Auténtico', 'Urbano']
    },
    {
      id: '04',
      name: 'Dark Stage',
      description: 'Escenario oscuro y versátil para piezas dramáticas, campañas editoriales o contenido más limpio y contundente.',
      image: '/set4.png',
      tags: ['Oscuro', 'Dramático', 'Versátil']
    },
  ];

  return (
    <section ref={sectionRef} id="sets" className="py-32 bg-[#111111] relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{
            backgroundPosition: ['0px 0px', '50px 50px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#FF2F92 1px, transparent 1px), linear-gradient(90deg, #FF2F92 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Floating glow orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, 100, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-[#FF2F92]/20 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 text-[#F2F2F2] leading-tight">
            <motion.span
              className="block"
              style={{ opacity: line1Opacity, y: line1Y }}
            >
              4 sets. 4 escenarios.
            </motion.span>
            <motion.span
              className="block text-[#FF2F92]"
              style={{ opacity: line2Opacity, y: line2Y }}
              animate={{
                textShadow: [
                  '0 0 20px rgba(255,47,146,0.5)',
                  '0 0 40px rgba(255,47,146,0.8)',
                  '0 0 20px rgba(255,47,146,0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              4 formas de contar una historia.
            </motion.span>
          </h2>
          <motion.p
            style={{ opacity: paraOpacity, y: paraY }}
            className="text-lg sm:text-xl text-[#F2F2F2]/70 max-w-3xl mx-auto"
          >
            Explora los espacios y encuentra el fondo perfecto para tu próximo videoclip, campaña o shooting.
          </motion.p>
        </div>

        {/* Sets Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sets.map((set, index) => (
            <SetCard key={set.id} set={set} index={index} inView={cardsInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SetCard = ({ set, index, inView }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateX: 45 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl bg-[#050505] border-2 border-[#1B1B1B] transition-all duration-500"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#FF2F92]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"
      />

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={set.image}
          alt={`Set ${set.id} - ${set.name}`}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.15 : 1,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        
        {/* Multi-layer gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
          animate={{
            opacity: isHovered ? 1 : 0.9,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Set Number with glow */}
        <motion.div
          className="absolute top-8 left-8 z-20"
          animate={{
            scale: isHovered ? 1.1 : 1,
            textShadow: isHovered ? '0 0 30px rgba(255,47,146,1)' : '0 0 0px rgba(255,47,146,0)',
          }}
          transition={{ duration: 0.3 }}
        >
          <span className="font-display text-7xl sm:text-8xl font-black text-[#FF2F92] opacity-40">
            {set.id}
          </span>
        </motion.div>

        {/* Expand icon */}
        <motion.div
          className="absolute top-8 right-8 z-20 p-3 bg-[#050505]/80 backdrop-blur-md rounded-full border border-[#FF2F92]/30"
          animate={{
            scale: isHovered ? 1 : 0,
            rotate: isHovered ? 0 : 180,
          }}
          transition={{ duration: 0.3 }}
        >
          <Maximize2 className="text-[#FF2F92]" size={20} />
        </motion.div>

        {/* Animated corner accents */}
        <motion.div
          className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF2F92]"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.5,
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#FF2F92]"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.5,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="p-8 relative z-20">
        <motion.h3
          className="font-display text-3xl sm:text-4xl font-bold mb-4 text-[#F2F2F2]"
          animate={{
            color: isHovered ? '#FF2F92' : '#F2F2F2',
          }}
          transition={{ duration: 0.3 }}
        >
          Set {set.id} — {set.name}
        </motion.h3>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {set.tags.map((tag, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 + i * 0.1 }}
              className="px-3 py-1 text-xs font-semibold bg-[#1B1B1B] border border-[#FF2F92]/30 text-[#FF2F92] rounded-full"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <p className="text-[#F2F2F2]/70 mb-6 leading-relaxed">
          {set.description}
        </p>
        
        <motion.button
          animate={{ x: isHovered ? 10 : 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md font-bold text-lg text-[#FF2F92] hover:text-[#F2F2F2] hover:bg-[#FF2F92] transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#FF2F92]"
        >
          Ver set completo
          <motion.span
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex"
          >
            <ArrowRight size={20} />
          </motion.span>
        </motion.button>
      </div>

      {/* Animated bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92]"
        initial={{ width: '0%' }}
        animate={{
          width: isHovered ? '100%' : '0%',
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      />
    </motion.div>
  );
};