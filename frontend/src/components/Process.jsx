import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, Calendar, CheckCircle, Clapperboard } from 'lucide-react';

export const Process = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const steps = [
    { number: '01', icon: MessageCircle, title: 'Cuéntanos tu proyecto', description: 'Compártenos tu idea, tipo de producción y visión creativa.' },
    { number: '02', icon: Calendar, title: 'Te ayudamos a elegir el set', description: 'Seleccionamos el espacio perfecto según tus necesidades.' },
    { number: '03', icon: CheckCircle, title: 'Reservamos fecha y necesidades', description: 'Coordinamos todos los detalles técnicos y logísticos.' },
    { number: '04', icon: Clapperboard, title: 'Vienes y ruedas', description: 'Todo listo para que captures tu visión sin complicaciones.' },
  ];

  return (
    <section ref={containerRef} className="py-32 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4">
            — Proceso
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 text-[#F2F2F2] leading-tight">
            De la idea
            <br />
            <span className="bg-gradient-to-r from-[#FF2F92] to-[#A3165E] bg-clip-text text-transparent">al rodaje</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line with scroll animation */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#1B1B1B]">
            <motion.div
              className="w-full bg-gradient-to-b from-[#FF2F92] via-[#A3165E] to-[#FF2F92]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full lg:w-5/12 ${isEven ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, borderColor: '#FF2F92' }}
                      transition={{ duration: 0.3 }}
                      className="bg-[#050505] border border-[#1B1B1B] rounded-2xl p-8 group hover:shadow-[0_0_40px_rgba(255,47,146,0.15)] transition-shadow duration-500"
                    >
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'lg:justify-end' : 'lg:justify-start'} justify-start`}>
                        <motion.span
                          className="font-display text-6xl sm:text-7xl font-black text-[#FF2F92]/20"
                          whileHover={{ color: '#FF2F92', scale: 1.1 }}
                        >
                          {step.number}
                        </motion.span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3 text-[#F2F2F2]">
                        {step.title}
                      </h3>
                      <p className="text-[#F2F2F2]/70 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Icon Circle with pulse */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-20 h-20 bg-[#FF2F92] rounded-full items-center justify-center z-10 shadow-[0_0_40px_rgba(255,47,146,0.6)]"
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#FF2F92] rounded-full"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <Icon className="text-white relative z-10" size={32} />
                  </motion.div>

                  <div className="lg:hidden flex w-16 h-16 bg-[#FF2F92] rounded-full items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,47,146,0.5)]">
                    <Icon className="text-white" size={28} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
