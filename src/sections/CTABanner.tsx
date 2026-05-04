import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WhatsAppIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

const CTABanner: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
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

      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            delay: 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.3,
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
      ref={sectionRef}
      className="py-20 md:py-24"
      style={{
        background: 'linear-gradient(to right, #228B22, #1A6B1A)',
      }}
    >
      <div className="max-w-[1100px] mx-auto px-5 text-center">
        <h2
          ref={titleRef}
          className="text-2xl md:text-4xl font-extrabold text-white leading-tight mb-4"
          style={{ opacity: 0 }}
        >
          ¿Listo para potenciar tu producción?
        </h2>
        <p
          ref={subtitleRef}
          className="text-base md:text-lg text-white/85 mb-8"
          style={{ opacity: 0 }}
        >
          Escríbenos por WhatsApp y recibí asesoramiento personalizado
        </p>
        <a
          ref={buttonRef}
          href="https://wa.me/595973330662"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-agro-whatsapp text-white font-semibold text-base px-10 py-4 rounded-xl hover:bg-agro-whatsapp-hover transition-colors duration-200"
          style={{ opacity: 0 }}
        >
          <WhatsAppIcon size={20} />
          Contactar por WhatsApp
        </a>
      </div>
    </section>
  );
};

export default CTABanner;
