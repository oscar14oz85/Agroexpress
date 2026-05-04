import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WhatsAppIcon, MapPinIcon, ClockIcon, MailIcon, FacebookIcon, InstagramIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

const Contacto: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Construir el mensaje de WhatsApp
    const message = `Hola, soy ${formData.nombre}.%0AEmail: ${formData.email}%0ATeléfono: ${formData.telefono}%0A%0AMensaje:%0A${formData.mensaje}`;
    window.open(`https://wa.me/595973330662?text=${message}`, '_blank');
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="py-24 md:py-28"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[900px] mx-auto px-5">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[40px] font-bold text-agro-text leading-tight mb-4">
            Contacto
          </h2>
          <p className="text-base md:text-[17px] text-agro-text-secondary">
            Estamos para ayudarte. Escribinos por WhatsApp o completá el formulario.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
          {/* Form */}
          <div ref={formRef} style={{ opacity: 0 }}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="nombre" className="sr-only">Nombre completo</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Nombre completo"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full border border-agro-border rounded-[10px] px-4 py-3 text-[15px] text-agro-text placeholder:text-agro-text-secondary/60 hover:border-agro-green focus:border-agro-green focus:shadow-[0_0_0_3px_rgba(34,139,34,0.15)] focus:outline-none transition-all duration-200"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-agro-border rounded-[10px] px-4 py-3 text-[15px] text-agro-text placeholder:text-agro-text-secondary/60 hover:border-agro-green focus:border-agro-green focus:shadow-[0_0_0_3px_rgba(34,139,34,0.15)] focus:outline-none transition-all duration-200"
                />
              </div>
              <div>
                <label htmlFor="telefono" className="sr-only">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  placeholder="Teléfono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full border border-agro-border rounded-[10px] px-4 py-3 text-[15px] text-agro-text placeholder:text-agro-text-secondary/60 hover:border-agro-green focus:border-agro-green focus:shadow-[0_0_0_3px_rgba(34,139,34,0.15)] focus:outline-none transition-all duration-200"
                />
              </div>
              <div>
                <label htmlFor="mensaje" className="sr-only">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Mensaje"
                  rows={5}
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  className="w-full border border-agro-border rounded-[10px] px-4 py-3 text-[15px] text-agro-text placeholder:text-agro-text-secondary/60 hover:border-agro-green focus:border-agro-green focus:shadow-[0_0_0_3px_rgba(34,139,34,0.15)] focus:outline-none transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-agro-green text-white font-semibold text-[15px] px-8 py-3.5 rounded-[10px] hover:bg-agro-green-hover transition-colors duration-200"
              >
                Enviar mensaje
              </button>
            </form>
          </div>

          {/* Info */}
          <div ref={infoRef} style={{ opacity: 0 }}>
            <div className="flex flex-col gap-6">
              {/* WhatsApp */}
              <a
                href="https://wa.me/595973330662"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-agro-whatsapp/10 flex items-center justify-center shrink-0">
                  <WhatsAppIcon size={18} className="text-agro-whatsapp" />
                </div>
                <div>
                  <p className="text-sm text-agro-text-secondary">WhatsApp</p>
                  <p className="text-lg font-semibold text-agro-text group-hover:text-agro-green transition-colors">(0973) 330-662</p>
                </div>
              </a>

              {/* Ubicación */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agro-green-light flex items-center justify-center shrink-0">
                  <MapPinIcon size={18} className="text-agro-green" />
                </div>
                <div>
                  <p className="text-sm text-agro-text-secondary">Ubicación</p>
                  <p className="text-base text-agro-text">Paraguay</p>
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agro-green-light flex items-center justify-center shrink-0">
                  <ClockIcon size={18} className="text-agro-green" />
                </div>
                <div>
                  <p className="text-sm text-agro-text-secondary">Horario de atención</p>
                  <p className="text-base text-agro-text">Lun - Vie: 08:00 - 18:00</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agro-green-light flex items-center justify-center shrink-0">
                  <MailIcon size={18} className="text-agro-green" />
                </div>
                <div>
                  <p className="text-sm text-agro-text-secondary">Email</p>
                  <p className="text-base text-agro-text">info@agroexpresspy.com</p>
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-agro-border my-8" />

            {/* Social */}
            <div>
              <p className="text-sm text-agro-text-secondary mb-4">Seguinos en redes</p>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-agro-off-white flex items-center justify-center text-agro-text hover:bg-agro-green hover:text-white transition-all duration-200"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-agro-off-white flex items-center justify-center text-agro-text hover:bg-agro-green hover:text-white transition-all duration-200"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
