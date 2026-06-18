import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

export const Gallery = () => {
  const sectionRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Texto: aparece al entrar, desaparece antes de que las imágenes cubran todo
  const textOpacity = useTransform(scrollYProgress, [0, 0.1, 0.38, 0.55], [0, 1, 1, 0]);
  const textScale   = useTransform(scrollYProgress, [0, 0.1, 0.38, 0.55], [0.85, 1, 1, 0.9]);

  // Imágenes: escalan desde el centro hacia afuera al scrollear
  const cellScale = useTransform(scrollYProgress, [0.05, 0.85], [0.62, 1]);

  // 5 celdas — set4 se reutiliza como 5ª ya que solo hay 4 imágenes
  const images = [
    { src: '/set1.jpeg', alt: 'Set Industrial',    label: '01 / Industrial'    },
    { src: '/set2.png',  alt: 'Set Neon Room',     label: '02 / Neon Room'     },
    { src: '/set3.png',  alt: 'Set Street Corner', label: '03 / Street Corner' },
    { src: '/set4.png',  alt: 'Set Dark Stage',    label: '04 / Dark Stage'    },
    { src: '/set4.png',  alt: 'Set Dark Stage II', label: '04 / Dark Stage II' },
  ];

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="bg-[#050505]"
      style={{ height: '350vh' }}
    >
      {/* Viewport sticky */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ── Bento grid: layout asimétrico 8 columnas (igual que Hero Demo1) ── */}
        <div
          className="
            absolute inset-0 p-4 gap-4
            grid grid-cols-8
            grid-rows-[1fr_0.5fr_0.5fr_1fr]

            [&>*:first-child]:col-span-8      md:[&>*:first-child]:col-span-6
            [&>*:first-child]:row-span-3
            [&>*:first-child]:origin-center

            [&>*:nth-child(2)]:col-span-2     [&>*:nth-child(2)]:row-span-2
            [&>*:nth-child(2)]:hidden          md:[&>*:nth-child(2)]:block
            [&>*:nth-child(2)]:origin-center

            [&>*:nth-child(3)]:col-span-2     [&>*:nth-child(3)]:row-span-2
            [&>*:nth-child(3)]:hidden          md:[&>*:nth-child(3)]:block
            [&>*:nth-child(3)]:origin-center

            [&>*:nth-child(4)]:col-span-4     md:[&>*:nth-child(4)]:col-span-3
            [&>*:nth-child(4)]:origin-center

            [&>*:nth-child(5)]:col-span-4     md:[&>*:nth-child(5)]:col-span-3
            [&>*:nth-child(5)]:origin-center
          "
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="overflow-hidden rounded-2xl relative group cursor-pointer"
              style={{ scale: cellScale }}
              onClick={() => setSelectedImage(image)}
            >
              <motion.img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-[#FF2F92]/0 group-hover:bg-[#FF2F92]/10 transition-all duration-500" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span className="text-[#F2F2F2] font-bold tracking-wider text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  {image.label}
                </span>
                <div className="p-2 bg-[#FF2F92] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="text-white" size={16} />
                </div>
              </div>

              <div className="absolute top-3 left-3  w-6 h-6 border-t-2 border-l-2 border-[#FF2F92] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#FF2F92] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Texto overlay centrado */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4 pointer-events-none"
          style={{ opacity: textOpacity, scale: textScale }}
        >
          <span className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4">
            — Galería
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black leading-tight">
            <span className="block text-[#F2F2F2]">
              Visualiza el espacio
            </span>
            <motion.span
              className="block bg-gradient-to-r from-[#FF2F92] via-[#A3165E] to-[#FF2F92] bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              antes de pisarlo
            </motion.span>
          </h2>
        </motion.div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[80] bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.button
              className="absolute top-6 right-6 p-3 bg-[#FF2F92] rounded-full text-white z-10"
              whileHover={{ scale: 1.1, rotate: 90 }}
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl w-full flex justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-2xl"
              />
              <div className="absolute bottom-4 left-4 px-4 py-2 bg-[#050505]/80 backdrop-blur-md rounded-full border border-[#FF2F92]/30">
                <span className="text-[#F2F2F2] font-display font-bold">
                  {selectedImage.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
