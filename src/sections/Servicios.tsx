import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SeedIcon, WrenchIcon, SprayIcon, HeadsetIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    icon: <SeedIcon size={40} className="text-[#A8C5A0]" />,
    title: 'Tecnología para Siembra',
    description:
      'Accesorios tecnológicos que aumentan la eficiencia de siembra, optimizando el uso de semilla y mejorando la distribución en el surco.',
  },
  {
    icon: <WrenchIcon size={40} className="text-[#A8C5A0]" />,
    title: 'Mantenimiento de Maquinaria',
    description:
      'Servicio técnico especializado para maquinarias agrícolas. Diagnóstico, reparación y mantenimiento preventivo.',
  },
  {
    icon: <SprayIcon size={40} className="text-[#A8C5A0]" />,
    title: 'Calibración y Limpieza',
    description:
      'Calibración profesional y limpieza integral del sistema de pulverización. Aseguramos la dosis correcta y un patrón de aplicación uniforme.',
  },
  {
    icon: <HeadsetIcon size={40} className="text-[#A8C5A0]" />,
    title: 'Asesoría Técnica',
    description:
      'Soporte personalizado para tu producción. Nuestros especialistas te guían en la selección y aplicación de los productos adecuados.',
  },
];

const Servicios: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      cardsRef.current.forEach((card) => {
        if (card) card.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.12,
            ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="py-24 md:py-28"
      style={{ backgroundColor: '#1C3322' }}
    >
      <div className="max-w-[1100px] mx-auto px-5">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[40px] font-bold text-[#F5F5F0] leading-tight mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-base md:text-[17px] text-[#A8C5A0]">
            Más que productos, te acompañamos en cada paso
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
              className="rounded-2xl p-8 md:p-9 transition-all duration-300 border border-white/[0.08] bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]"
              style={{ opacity: 0 }}
            >
              {/* Icon */}
              <div className="mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-[#F5F5F0] mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[15px] text-[#A8C5A0] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;
