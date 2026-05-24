import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ZoomIn } from 'lucide-react';

export const Gallery = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: '/set1.jpeg', alt: 'Set Industrial', span: 'col-span-2 row-span-2', label: '01 / Industrial' },
    { src: '/set2.png', alt: 'Set Neon Room', span: 'col-span-1 row-span-1', label: '02 / Neon Room' },
    { src: '/set3.png', alt: 'Set Street Corner', span: 'col-span-1 row-span-1', label: '03 / Street Corner' },
    { src: '/set4.png', alt: 'Set Dark Stage', span: 'col-span-2 row-span-1', label: '04 / Dark Stage' },
  ];

  return (
    <section id="galeria" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#FF2F92] text-sm font-bold tracking-[0.3em] uppercase mb-4">
            — Galería
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 text-[#F2F2F2] leading-tight">
            Visualiza el espacio
            <br />
            <span className="bg-gradient-to-r from-[#FF2F92] to-[#A3165E] bg-clip-text text-transparent">antes de pisarlo</span>
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              className={`${image.span} relative group overflow-hidden rounded-2xl cursor-pointer`}
              onClick={() => setSelectedImage(image)}
            >
              <motion.img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

              {/* Pink overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-[#FF2F92]/0 group-hover:bg-[#FF2F92]/10 transition-all duration-500"
              />

              {/* Label */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 flex items-end justify-between"
              >
                <span className="text-[#F2F2F2] font-display text-lg font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {image.label}
                </span>
                <motion.div
                  className="p-3 bg-[#FF2F92] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <ZoomIn className="text-white" size={20} />
                </motion.div>
              </motion.div>

              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#FF2F92] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#FF2F92] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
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
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-contain rounded-2xl"
              />
              <div className="absolute bottom-6 left-6 px-4 py-2 bg-[#050505]/80 backdrop-blur-md rounded-full border border-[#FF2F92]/30">
                <span className="text-[#F2F2F2] font-display font-bold">{selectedImage.label}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
