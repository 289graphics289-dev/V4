import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionMap = {
      hero: 'Inicio',
      sets: 'Sets',
      servicios: 'Servicios',
      galeria: 'Galería',
      contacto: 'Contacto',
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = sectionMap[entry.target.id];
            if (label) setActiveTab(label);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    Object.keys(sectionMap).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const menuItems = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sets', href: '#sets' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (href, label) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
    if (label) setActiveTab(label);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-[#1B1B1B]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center cursor-pointer"
              onClick={() => scrollToSection('#hero', 'Inicio')}
            >
              <img src="/logo.png" alt="La Nave Studio" className="h-12 sm:h-16 w-auto" />
            </motion.div>

            {/* Desktop Tubelight Navbar */}
            <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg">
              {menuItems.map((item) => {
                const isActive = activeTab === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href, item.label)}
                    className={`relative cursor-pointer text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FF2F92]'
                        : 'text-white/60 hover:text-[#FF2F92]'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="lamp"
                        className="absolute inset-0 w-full bg-white/5 rounded-full -z-0"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      >
                        {/* Tubelight beam */}
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#FF2F92] rounded-t-full">
                          <div className="absolute w-12 h-6 bg-[#FF2F92]/20 rounded-full blur-md -top-2 -left-2" />
                          <div className="absolute w-8 h-6 bg-[#FF2F92]/20 rounded-full blur-md -top-1" />
                          <div className="absolute w-4 h-4 bg-[#FF2F92]/20 rounded-full blur-sm top-0 left-2" />
                        </div>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden md:block">
              <Button
                onClick={() => scrollToSection('#contacto', 'Contacto')}
                className="bg-[#FF2F92] hover:bg-[#A3165E] text-white font-semibold px-6 py-2 rounded-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,47,146,0.5)]"
              >
                Reservar espacio
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#F2F2F2] hover:text-[#FF2F92] transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full space-y-8">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href, item.label)}
                  className="text-[#F2F2F2] hover:text-[#FF2F92] transition-colors duration-300 text-2xl font-semibold"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  onClick={() => scrollToSection('#contacto', 'Contacto')}
                  className="bg-[#FF2F92] hover:bg-[#A3165E] text-white font-semibold px-8 py-3 text-lg rounded-md"
                >
                  Reservar espacio
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};