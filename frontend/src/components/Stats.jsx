import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CountUp = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.5 });

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export const Stats = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  const stats = [
    { value: 4, suffix: '', label: 'Sets diferenciados' },
    { value: 500, suffix: 'm²', label: 'Espacio total' },
    { value: 100, suffix: '+', label: 'Producciones' },
    { value: 24, suffix: '/7', label: 'Disponibilidad' },
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-y border-[#1B1B1B]">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FF2F92]/30 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="text-center group"
            >
              <motion.div
                className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-2"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <span className="bg-gradient-to-b from-[#F2F2F2] to-[#FF2F92] bg-clip-text text-transparent">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </span>
              </motion.div>
              <p className="text-[#F2F2F2]/60 text-sm uppercase tracking-widest font-medium">
                {stat.label}
              </p>
              <motion.div
                className="h-0.5 bg-gradient-to-r from-transparent via-[#FF2F92] to-transparent mt-4 mx-auto"
                initial={{ width: '0%' }}
                animate={inView ? { width: '60%' } : {}}
                transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
