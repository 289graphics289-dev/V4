import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';

export const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoProduccion: '',
    setInteres: '',
    fecha: '',
    mensaje: '',
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    console.log('Form submitted:', formData);
    toast({
      title: "Mensaje enviado",
      description: "Te contactaremos pronto para confirmar tu reserva.",
    });
    // Reset form
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      tipoProduccion: '',
      setInteres: '',
      fecha: '',
      mensaje: '',
    });
  };

  return (
    <section id="contacto" className="py-24 sm:py-32 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-[#F2F2F2]">
            Reserva
            <br />
            <span className="text-[#FF2F92]">La Nave Studio</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold mb-6 text-[#F2F2F2]">
                Información de contacto
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#050505] rounded-lg">
                    <Phone className="text-[#FF2F92]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#F2F2F2]/50 text-sm mb-1">Teléfono / WhatsApp</p>
                    <p className="text-[#F2F2F2] font-medium">+34 XXX XXX XXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#050505] rounded-lg">
                    <Mail className="text-[#FF2F92]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#F2F2F2]/50 text-sm mb-1">Email</p>
                    <p className="text-[#F2F2F2] font-medium">info@lanavestudio.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#050505] rounded-lg">
                    <Instagram className="text-[#FF2F92]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#F2F2F2]/50 text-sm mb-1">Instagram</p>
                    <p className="text-[#F2F2F2] font-medium">@lanavestudio</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#050505] rounded-lg">
                    <MapPin className="text-[#FF2F92]" size={24} />
                  </div>
                  <div>
                    <p className="text-[#F2F2F2]/50 text-sm mb-1">Ubicación</p>
                    <p className="text-[#F2F2F2] font-medium">Madrid, España</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <div className="hidden lg:block">
              <div className="relative h-64 rounded-lg overflow-hidden group">
                <img
                  src="/set3.png"
                  alt="La Nave Studio"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 bg-[#050505] border border-[#1B1B1B] rounded-lg p-8">
              <div>
                <label className="block text-[#F2F2F2] mb-2 font-medium">Nombre</label>
                <Input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => handleChange('nombre', e.target.value)}
                  required
                  className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2] focus:border-[#FF2F92] focus:ring-[#FF2F92]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#F2F2F2] mb-2 font-medium">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                    className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2] focus:border-[#FF2F92] focus:ring-[#FF2F92]"
                  />
                </div>

                <div>
                  <label className="block text-[#F2F2F2] mb-2 font-medium">Teléfono</label>
                  <Input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => handleChange('telefono', e.target.value)}
                    className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2] focus:border-[#FF2F92] focus:ring-[#FF2F92]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#F2F2F2] mb-2 font-medium">Tipo de producción</label>
                  <Select onValueChange={(value) => handleChange('tipoProduccion', value)}>
                    <SelectTrigger className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2]">
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2]">
                      <SelectItem value="videoclip">Videoclip</SelectItem>
                      <SelectItem value="anuncio">Anuncio</SelectItem>
                      <SelectItem value="foto">Sesión de foto</SelectItem>
                      <SelectItem value="redes">Contenido para redes</SelectItem>
                      <SelectItem value="editorial">Editorial</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-[#F2F2F2] mb-2 font-medium">Set de interés</label>
                  <Select onValueChange={(value) => handleChange('setInteres', value)}>
                    <SelectTrigger className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2]">
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2]">
                      <SelectItem value="set1">Set 01 - Industrial</SelectItem>
                      <SelectItem value="set2">Set 02 - Neon Room</SelectItem>
                      <SelectItem value="set3">Set 03 - Street Corner</SelectItem>
                      <SelectItem value="set4">Set 04 - Dark Stage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-[#F2F2F2] mb-2 font-medium">Fecha aproximada</label>
                <Input
                  type="date"
                  value={formData.fecha}
                  onChange={(e) => handleChange('fecha', e.target.value)}
                  className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2] focus:border-[#FF2F92] focus:ring-[#FF2F92]"
                />
              </div>

              <div>
                <label className="block text-[#F2F2F2] mb-2 font-medium">Mensaje</label>
                <Textarea
                  value={formData.mensaje}
                  onChange={(e) => handleChange('mensaje', e.target.value)}
                  rows={4}
                  className="bg-[#1B1B1B] border-[#1B1B1B] text-[#F2F2F2] focus:border-[#FF2F92] focus:ring-[#FF2F92] resize-none"
                  placeholder="Cuéntanos más sobre tu proyecto..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#FF2F92] hover:bg-[#A3165E] text-white font-semibold py-6 rounded-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,47,146,0.5)] group"
              >
                Enviar mensaje
                <Send className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};