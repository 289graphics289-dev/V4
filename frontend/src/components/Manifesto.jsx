import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Eye, Clapperboard, Film } from 'lucide-react';

export const Manifesto = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const features = [
    { icon: Eye, title: 'Estética urbana', description: 'Espacios con identidad visual, textura y una atmósfera que suma a cámara.' },
    { icon: Clapperboard, title: 'Producción versátil', description: 'Ideal para artistas, creativos, marcas, productoras y campañas audiovisuales.' },
    { icon: Film, title: 'Cuatro sets, múltiples narrativas', description: 'Cuatro escenarios distintos para adaptar cada proyecto a su lenguaje visual.' },
  ];

  return (
    <section id="manifesto" className="py-32 bg-[#050505] relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.15, 0.05],
          x: [0, 50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF2F92]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.05, 0.15, 0.05],
          x: [0, -50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#A3165E]/20 rounded-full blur-3xl"
      />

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
            — Manifiesto
          </motion.span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-8 text-[#F2F2F2] leading-tight">
            No es solo un estudio.
            <br />
            <motion.span
              className="inline-block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% 100%' }}
            >
              Es una localización con actitud.
            </motion.span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-[#F2F2F2]/70 max-w-4xl mx-auto leading-relaxed"
          >
            La Nave Studio es un espacio visual diseñado para producciones que buscan una estética distinta.
            Un entorno urbano con personalidad, preparado para videoclips, campañas, shootings y contenido
            audiovisual donde cada plano necesita presencia, textura y carácter.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="bg-[#111111] border border-[#1B1B1B] rounded-2xl p-10 h-full transition-all duration-500 hover:border-[#FF2F92]/50 hover:shadow-[0_0_40px_rgba(255,47,146,0.2)] relative overflow-hidden">
                  <motion.div
                    className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF2F92]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <motion.div
                    className="mb-6 inline-flex p-4 bg-[#1B1B1B] rounded-xl group-hover:bg-[#FF2F92]/10 transition-all duration-300 relative"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-[#FF2F92]" size={32} />
                  </motion.div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-[#F2F2F2]">
                    {feature.title}
                  </h3>

                  <p className="text-[#F2F2F2]/70 leading-relaxed">
                    {feature.description}
                  </p>

                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#FF2F92] to-[#A3165E]"
                    initial={{ width: '0%' }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
