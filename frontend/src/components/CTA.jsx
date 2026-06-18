import React, { useState, useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

// ── Animation variants ──────────────────────────────────────────────────────

// Stagger entrada: izquierda a derecha / Salida: derecha a izquierda (staggerDirection: -1)
const headlineVariants = {
  hidden: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

// Palabra: sube al entrar, baja al salir (exit más rápido — regla exit-faster-than-enter)
const wordVariants = {
  hidden: {
    y: '115%',
    opacity: 0,
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// Párrafo: blur+fade entrada / blur+fade salida
const blurFadeVariants = {
  hidden: {
    opacity: 0,
    filter: 'blur(8px)',
    y: 14,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut', delay: 0.55 },
  },
};

// Botones: spring entrada / fade rápido salida
const buttonsVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.28, ease: 'easeIn' },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24, delay: 0.75 },
  },
};

// ── Helpers ─────────────────────────────────────────────────────────────────

const gridBackgroundStyle = {
  backgroundImage:
    'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)',
  backgroundSize: '3rem 3rem',
};

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const handleWhatsApp = () => {
  window.open('https://wa.me/34XXXXXXXXX', '_blank', 'noopener noreferrer');
};

const WordReveal = ({ words, className = '' }) =>
  words.map((word, i) => (
    <span
      key={i}
      style={{ overflow: 'hidden', display: 'inline-block', verticalAlign: 'bottom' }}
    >
      <motion.span
        variants={wordVariants}
        style={{ display: 'inline-block' }}
        className={className}
      >
        {word}
        {i < words.length - 1 ? ' ' : ''}
      </motion.span>
    </span>
  ));

// ── Component ────────────────────────────────────────────────────────────────

export const CTA = () => {
  const [hovered, setHovered] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Ref sobre el bloque de texto — controla entrada Y salida
  const textRef = useRef(null);
  const inView = useInView(textRef, {
    once: false,
    margin: '-15% 0px -15% 0px',
  });

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const pos = isMobile
    ? { backX: 48, frontX: -38, backHoverX: 80, frontHoverX: -70, spreadX: 70, spreadFrontX: -60 }
    : { backX: 90, frontX: -70, backHoverX: 150, frontHoverX: -130, spreadX: 110, spreadFrontX: -90 };

  const animateState = shouldReduceMotion ? 'visible' : inView ? 'visible' : 'hidden';

  return (
    <section className={cn('relative w-full overflow-hidden bg-background text-foreground')}>
      <div className="absolute inset-0 pointer-events-none" style={gridBackgroundStyle} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/75 to-background pointer-events-none" />

      <div className="relative container mx-auto flex min-h-[90vh] items-center justify-between px-6 py-24 flex-col lg:flex-row gap-16">

        {/* ── Left: Text Content ── */}
        <div ref={textRef} className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-1/2">

          {/* Titular — word-by-word cortina */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-display leading-tight"
            variants={headlineVariants}
            initial="hidden"
            animate={animateState}
          >
            <WordReveal words={['¿Tienes', 'una', 'idea']} />
            <br />
            <WordReveal words={['visual', 'en', 'mente?']} className="text-[#FF2F92]" />
          </motion.h2>

          {/* Párrafo — blur + fade */}
          <motion.p
            className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed"
            variants={blurFadeVariants}
            initial="hidden"
            animate={animateState}
          >
            Haz que tu próximo videoclip, campaña o sesión ocurra en un espacio con identidad.
          </motion.p>

          {/* Botones — spring */}
          <motion.div
            variants={buttonsVariants}
            initial="hidden"
            animate={animateState}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#contacto')}
              className="h-12 px-8 text-base bg-[#FF2F92] hover:bg-[#c4196e] text-white font-bold rounded-xl transition-all duration-300 pink-glow-hover"
            >
              Reservar espacio
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>

            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="h-12 px-8 text-base border border-[#F2F2F2]/25 bg-transparent hover:bg-[#F2F2F2]/8 text-[#F2F2F2]/65 hover:text-[#F2F2F2] font-semibold rounded-xl transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Hablar por WhatsApp
            </Button>
          </motion.div>
        </div>

        {/* ── Right: Overlapping Card Images ── */}
        <motion.div
          className="relative lg:w-1/2 h-56 md:h-96 w-full flex items-center justify-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.img
            src="/seccion_final2.jpg"
            alt="Set de LA NAVE STUDIO"
            className="absolute h-36 w-52 md:h-72 md:w-96 rounded-2xl shadow-2xl object-cover cursor-pointer"
            animate={
              hovered === 'front'
                ? { x: pos.backHoverX, rotate: -14, y: 8, zIndex: 3, transition: { duration: 0.35, ease: 'easeOut' } }
                : hovered === 'back'
                ? { x: pos.spreadX, rotate: -10, y: -14, zIndex: 3, transition: { duration: 0.35, ease: 'easeOut' } }
                : { x: pos.backX, rotate: -6, y: 0, zIndex: 1, transition: { duration: 0.35, ease: 'easeOut' } }
            }
            onHoverStart={() => setHovered('back')}
            onHoverEnd={() => setHovered(null)}
            onTapStart={() => setHovered('back')}
            onTap={() => setHovered(null)}
            onTapCancel={() => setHovered(null)}
          />
          <motion.img
            src="/seccion_final1.jpg"
            alt="Set de LA NAVE STUDIO"
            className="absolute h-36 w-52 md:h-72 md:w-96 rounded-2xl shadow-2xl object-cover cursor-pointer"
            animate={
              hovered === 'back'
                ? { x: pos.frontHoverX, rotate: 14, y: 8, zIndex: 1, transition: { duration: 0.35, ease: 'easeOut' } }
                : hovered === 'front'
                ? { x: pos.spreadFrontX, rotate: 10, y: -14, zIndex: 3, transition: { duration: 0.35, ease: 'easeOut' } }
                : { x: pos.frontX, rotate: 6, y: 0, zIndex: 2, transition: { duration: 0.35, ease: 'easeOut' } }
            }
            onHoverStart={() => setHovered('front')}
            onHoverEnd={() => setHovered(null)}
            onTapStart={() => setHovered('front')}
            onTap={() => setHovered(null)}
            onTapCancel={() => setHovered(null)}
          />
        </motion.div>
      </div>
    </section>
  );
};
