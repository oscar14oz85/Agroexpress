import React, { useState, useEffect, useCallback } from 'react';
import { WhatsAppIcon, MenuIcon, CloseIcon } from '../components/Icons';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 64;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] h-16 flex items-center transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_1px_4px_rgba(0,0,0,0.06)]' : ''
        }`}
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')} className="flex items-center shrink-0">
            <img
              src="/images/logo-agroexpress.jpg"
              alt="Agro Express PY"
              className="h-10 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-agro-text hover:text-agro-green transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp Button */}
          <a
            href="https://wa.me/595973330662"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-agro-whatsapp text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-agro-whatsapp-hover transition-colors duration-200"
          >
            <WhatsAppIcon size={16} />
            Escríbenos
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-agro-text"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[999] bg-white pt-16 md:hidden">
          <nav className="flex flex-col items-center justify-center h-full gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xl font-medium text-agro-text hover:text-agro-green transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/595973330662"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-agro-whatsapp text-white text-base font-semibold px-6 py-3 rounded-full hover:bg-agro-whatsapp-hover transition-colors duration-200 mt-4"
            >
              <WhatsAppIcon size={18} />
              Escríbenos por WhatsApp
            </a>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
