import React, { useEffect, useRef } from 'react';
import TextWaveEffect from '../components/TextWaveEffect';
import { WhatsAppIcon, ChevronDownIcon } from '../components/Icons';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    )
    .fromTo(
      descRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      0.3
    )
    .fromTo(
      buttonsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      0.5
    )
    .fromTo(
      scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      0.8
    );

    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: 60 },
        { opacity: 0.9, x: 0, duration: 1 },
        0.4
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 64;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-64px)] mt-16 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #E8F5E4 0%, #F5F5F0 100%)',
      }}
    >
      {/* Decorative field image - desktop only */}
      <div
        ref={imageRef}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-[45%]"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-field.jpg"
          alt="Campo agrícola"
          className="w-full h-full object-cover"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 30%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 30%)',
          }}
          loading="eager"
        />
      </div>

      <div className="relative z-10 max-w-[700px] mx-auto px-5 text-center lg:text-left lg:mx-0 lg:ml-[5%]">
        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xs font-semibold uppercase tracking-[0.15em] text-agro-green mb-6"
          style={{ opacity: 0 }}
        >
          Insumos Agrícolas de Alto Rendimiento
        </p>

        {/* Main title with wave effect */}
        <h1 className="text-agro-text font-extrabold leading-[1.1] mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)' }}>
          <TextWaveEffect text="Soluciones que hacen crecer tu campo" />
        </h1>

        {/* Description */}
        <p
          ref={descRef}
          className="text-lg text-agro-text-secondary max-w-[520px] mx-auto lg:mx-0 mb-10 leading-relaxed"
          style={{ opacity: 0 }}
        >
          Biológicos de alta performance, bioestimulantes de alta tecnología y equipamiento especializado para maximizar cada hectárea.
        </p>

        {/* CTA Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          style={{ opacity: 0 }}
        >
          <a
            href="#productos"
            onClick={(e) => handleScrollTo(e, '#productos')}
            className="inline-flex items-center justify-center bg-agro-green text-white font-semibold text-[15px] px-8 py-3.5 rounded-xl hover:bg-agro-green-hover hover:-translate-y-0.5 hover:shadow-button transition-all duration-200"
          >
            Ver productos
          </a>
          <a
            href="https://wa.me/595973330662"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-[1.5px] border-agro-whatsapp text-agro-whatsapp font-semibold text-[15px] px-8 py-3.5 rounded-xl hover:bg-agro-whatsapp hover:text-white transition-all duration-200"
          >
            <WhatsAppIcon size={18} />
            Contactar por WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{ opacity: 0 }}
      >
        <div className="w-10 h-10 rounded-full border-2 border-agro-green/30 flex items-center justify-center animate-bounce-scroll">
          <ChevronDownIcon size={16} className="text-agro-green" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
