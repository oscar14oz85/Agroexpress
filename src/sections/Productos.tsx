import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductLine {
  name: string;
  description: string;
  logo: string;
  logoAlt: string;
  tag: string;
  tagBg: string;
  tagText: string;
  titleColor: string;
}

const PRODUCT_LINES: ProductLine[] = [
  {
    name: 'Línea Gran Vitalis',
    description:
      'Biológicos de alta performance para la protección del cultivo. Soluciones naturales que potencian las defensas de tus plantas contra patógenos y estrés ambiental.',
    logo: '/images/logo-granvitalis.png',
    logoAlt: 'Logo Gran Vitalis',
    tag: 'Protección',
    tagBg: '#FDF2F2',
    tagText: '#8B2635',
    titleColor: '#8B2635',
  },
  {
    name: 'Línea CTec Crop',
    description:
      'Bioestimulantes, nutricionales y auxiliares de aplicación de alta tecnología. Diseñados para alcanzar altos techos productivos en cada hectárea.',
    logo: '/images/logo-cteccrop.jpg',
    logoAlt: 'Logo CTec Crop',
    tag: 'Nutrición',
    tagBg: '#F0FDF0',
    tagText: '#228B22',
    titleColor: '#228B22',
  },
  {
    name: 'MagnoJet',
    description:
      'Accesorios y equipamientos de alta calidad para máquinas pulverizadoras. Servicio profesional de calibración y limpieza del sistema de pulverización.',
    logo: '/images/logo-magnojet.png',
    logoAlt: 'Logo MagnoJet',
    tag: 'Pulverización',
    tagBg: '#E8F0FE',
    tagText: '#1565C0',
    titleColor: '#1565C0',
  },
];

const Productos: React.FC = () => {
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
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: index * 0.15,
            ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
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
      id="productos"
      ref={sectionRef}
      className="py-24 md:py-28"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[1100px] mx-auto px-5">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[40px] font-bold text-agro-text leading-tight mb-4">
            Nuestras Líneas de Producto
          </h2>
          <p className="text-base md:text-[17px] text-agro-text-secondary">
            Tres familias de soluciones pensadas para cada etapa de tu cultivo
          </p>
        </div>

        {/* Product cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_LINES.map((product, index) => (
            <div
              key={product.name}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
              className="border border-agro-border rounded-2xl p-8 md:p-10 bg-white hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              style={{ opacity: 0 }}
            >
              {/* Logo */}
              <div className="h-12 mb-5 flex items-center">
                <img
                  src={product.logo}
                  alt={product.logoAlt}
                  className="h-full w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Name */}
              <h3
                className="text-xl md:text-[22px] font-bold mb-3"
                style={{ color: product.titleColor }}
              >
                {product.name}
              </h3>

              {/* Description */}
              <p className="text-[15px] text-agro-text-secondary leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Tag */}
              <span
                className="inline-block text-xs font-semibold rounded-full px-3.5 py-1"
                style={{
                  backgroundColor: product.tagBg,
                  color: product.tagText,
                }}
              >
                {product.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Productos;
