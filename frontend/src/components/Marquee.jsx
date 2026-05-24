import React from 'react';
import { motion } from 'framer-motion';

export const Marquee = ({ items, speed = 30, reverse = false }) => {
  return (
    <div className="relative overflow-hidden py-8 bg-[#050505] border-y border-[#1B1B1B]">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: reverse ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-12 px-12">
            <span className="font-display text-5xl sm:text-6xl md:text-7xl font-black text-[#F2F2F2] hover:text-[#FF2F92] transition-colors duration-300 cursor-default">
              {item}
            </span>
            <span className="w-3 h-3 bg-[#FF2F92] rounded-full flex-shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
