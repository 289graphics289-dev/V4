import React from 'react';
import ScrollExpandHero from './ui/ScrollExpandHero';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

const HeroContent = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className='max-w-4xl mx-auto text-center'>
      <p className='text-lg md:text-xl text-[#F2F2F2]/70 mb-10 leading-relaxed'>
        4 sets diseñados para producciones con carácter: videoclips, anuncios, editoriales, shootings y contenido de marca.
      </p>
      <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
        <Button
          onClick={() => scrollToSection('#sets')}
          className='bg-[#FF2F92] hover:bg-[#A3165E] text-white font-bold px-10 py-7 text-lg rounded-xl transition-all duration-300'
        >
          <Play className='mr-2' size={20} />
          Ver sets
        </Button>
        <Button
          onClick={() => scrollToSection('#contacto')}
          variant='outline'
          className='border-2 border-[#F2F2F2] bg-transparent hover:bg-[#F2F2F2] text-[#F2F2F2] hover:text-[#050505] font-bold px-10 py-7 text-lg rounded-xl transition-all duration-300'
        >
          Reservar ahora
        </Button>
      </div>
    </div>
  );
};

export const Hero = () => {
  return (
    <section id='hero'>
      <ScrollExpandHero
        mediaType='image'
        mediaSrc='/hero2.jpg'
        bgImageSrc='/hero1.jpg'
        title='LA NAVE'
        date='ESTUDIO AUDIOVISUAL'
        accentSecondWord
        textBlend
      >
        <HeroContent />
      </ScrollExpandHero>
    </section>
  );
};
