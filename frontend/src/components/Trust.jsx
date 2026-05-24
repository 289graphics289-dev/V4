import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Image as ImageIcon, TrendingUp, Award } from 'lucide-react';

export const Trust = () => {
  const ref = useRef(null);
  const [inViewRef, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  // Logo subtle movement
  const logoX = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.04, 0.1, 0.04]);

  const highlights = [
    { icon: Target, label: '4 sets diferenciados' },
    { icon: ImageIcon, label: 'Estética urbana' },
    { icon: TrendingUp, label: 'Adaptable a distintas producciones' },
    { icon: Award, label: 'Imagen premium' },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#111111] relative overflow-hidden">
      {/* Background glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF2F92]/10 rounded-full blur-3xl"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={inViewRef}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4">
            — Por qué La Nave
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-8 text-[#F2F2F2] leading-tight">
            Diseñado para crear
            <br />
            <span className="bg-gradient-to-r from-[#FF2F92] to-[#A3165E] bg-clip-text text-transparent">
              piezas con presencia
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-[#F2F2F2]/70 max-w-3xl mx-auto mb-12 leading-relaxed">
            La Nave Studio no busca ser un fondo neutro. Está pensado para aportar lenguaje visual,
            atmósfera y carácter a cada producción. Un espacio donde el entorno no acompaña: suma.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <motion.div
                    className="mb-4 p-5 bg-[#050505] rounded-full border border-[#1B1B1B] group-hover:border-[#FF2F92] transition-all duration-300 relative"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-[#FF2F92]" size={28} />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#FF2F92]"
                      initial={{ scale: 1, opacity: 0 }}
                      whileHover={{ scale: 1.3, opacity: 0 }}
                      animate={{
                        scale: [1, 1.3],
                        opacity: [0.5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    />
                  </motion.div>
                  <p className="text-[#F2F2F2] font-medium group-hover:text-[#FF2F92] transition-colors">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
