import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const cardsVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.3,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

const gridBackgroundStyle = {
  backgroundImage:
    'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)',
  backgroundSize: '3rem 3rem',
};

const handleNav = (href) => {
  if (href.startsWith('#')) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.open(href, '_blank', 'noopener noreferrer');
  }
};

export const StudioHero = ({
  title,
  description,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText,
  secondaryButtonHref,
  imageUrl1,
  imageUrl2,
  className,
}) => {
  return (
    <section
      className={cn('relative w-full overflow-hidden bg-background text-foreground', className)}
    >
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none" style={gridBackgroundStyle} />
      {/* Gradient vignette over grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/75 to-background pointer-events-none" />

      <motion.div
        className="relative container mx-auto flex min-h-[90vh] items-center justify-between px-6 py-24 flex-col lg:flex-row gap-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* ── Left: Text Content ── */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-1/2">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-display leading-tight"
            variants={itemVariants}
          >
            {title}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed"
            variants={itemVariants}
          >
            {description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => handleNav(primaryButtonHref)}
              className="h-12 px-8 text-base bg-[#FF2F92] hover:bg-[#c4196e] text-white font-bold rounded-xl transition-all duration-300 pink-glow-hover"
            >
              {primaryButtonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              onClick={() => handleNav(secondaryButtonHref)}
              className="h-12 px-8 text-base border border-[#F2F2F2]/25 bg-transparent hover:bg-[#F2F2F2]/8 text-[#F2F2F2]/65 hover:text-[#F2F2F2] font-semibold rounded-xl transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              {secondaryButtonText}
            </Button>
          </motion.div>
        </div>

        {/* ── Right: Overlapping Card Images ── */}
        <motion.div
          className="relative lg:w-1/2 h-72 md:h-96 w-full flex items-center justify-center"
          variants={cardsVariants}
        >
          {/* Back card — rotated left, offset right */}
          <motion.img
            src={imageUrl2}
            alt="Set de LA NAVE STUDIO"
            variants={cardItemVariants}
            whileHover={{ y: -12, rotate: -7, transition: { duration: 0.3 } }}
            className="absolute h-44 md:h-72 w-64 md:w-96 rounded-2xl shadow-2xl object-cover"
            style={{ transform: 'rotate(-6deg) translateX(5rem)' }}
          />
          {/* Front card — rotated right, offset left */}
          <motion.img
            src={imageUrl1}
            alt="Set de LA NAVE STUDIO"
            variants={cardItemVariants}
            whileHover={{ y: -12, rotate: 7, transition: { duration: 0.3 } }}
            className="absolute h-44 md:h-72 w-64 md:w-96 rounded-2xl shadow-2xl object-cover"
            style={{ transform: 'rotate(6deg) translateX(-4rem)' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
