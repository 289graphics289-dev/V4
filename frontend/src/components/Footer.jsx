import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1B1B1B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src="/logo.png" alt="La Nave Studio" className="h-16 w-auto mb-4" />
            <p className="text-[#F2F2F2]/60 text-sm leading-relaxed">
              Espacio urbano para videoclips, campañas y contenido audiovisual.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4 text-[#F2F2F2]">Navegación</h3>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '#hero' },
                { label: 'Sets', href: '#sets' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Galería', href: '#galeria' },
                { label: 'Contacto', href: '#contacto' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-[#F2F2F2]/60 hover:text-[#FF2F92] transition-colors duration-300 text-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4 text-[#F2F2F2]">Contacto</h3>
            <div className="space-y-3 mb-6">
              <a href="tel:+34XXXXXXXXX" className="flex items-center gap-2 text-[#F2F2F2]/60 hover:text-[#FF2F92] transition-colors duration-300 text-sm">
                <Phone size={16} />
                +34 XXX XXX XXX
              </a>
              <a href="mailto:info@lanavestudio.com" className="flex items-center gap-2 text-[#F2F2F2]/60 hover:text-[#FF2F92] transition-colors duration-300 text-sm">
                <Mail size={16} />
                info@lanavestudio.com
              </a>
            </div>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/lanavestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#1B1B1B] rounded-lg hover:bg-[#FF2F92] transition-all duration-300 group"
              >
                <Instagram className="text-[#F2F2F2] group-hover:scale-110 transition-transform" size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1B1B1B]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#F2F2F2]/40 text-sm">
              © {new Date().getFullYear()} La Nave Studio. Todos los derechos reservados.
            </p>
            <p className="text-[#F2F2F2]/40 text-sm">
              Diseñado con carácter. Producido con actitud.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};