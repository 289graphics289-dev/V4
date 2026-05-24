import React from 'react';
import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Sets } from './components/Sets';
import { Stats } from './components/Stats';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Showreel } from './components/Showreel';
import { Gallery } from './components/Gallery';
import { Trust } from './components/Trust';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <Hero />
      <Marquee items={['VIDEOCLIPS', 'CAMPAÑAS', 'EDITORIAL', 'STREETWEAR', 'BRANDED CONTENT', 'SHOOTINGS']} speed={30} />
      <Manifesto />
      <Sets />
      <Stats />
      <Services />
      <Marquee items={['MADRID', 'ESPAÑA', '4 SETS', 'PRODUCCIÓN AUDIOVISUAL', 'ESTÉTICA URBANA']} speed={40} reverse />
      <Process />
      <Showreel />
      <Gallery />
      <Trust />
      <CTA />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
