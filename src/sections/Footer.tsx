import React, { useCallback } from 'react';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

const Footer: React.FC = () => {
  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
  }, []);

  return (
    <footer className="py-12" style={{ backgroundColor: '#1C1C1A' }}>
      <div className="max-w-[1100px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <img
              src="/images/logo-agroexpress.jpg"
              alt="Agro Express PY"
              className="h-10 w-auto mx-auto md:mx-0 mb-4"
              loading="lazy"
            />
            <p className="text-sm text-agro-footer-text leading-relaxed">
              Insumos agrícolas de alto rendimiento para el productor paraguayo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-semibold text-[#F5F5F0] uppercase tracking-wide mb-4">
              Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-agro-footer-text hover:text-[#F5F5F0] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-semibold text-[#F5F5F0] uppercase tracking-wide mb-4">
              Contacto
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="https://wa.me/595973330662"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-agro-footer-text hover:text-[#F5F5F0] transition-colors duration-200"
                >
                  (0973) 330-662
                </a>
              </li>
              <li>
                <span className="text-sm text-agro-footer-text">
                  Paraguay
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08] mt-8 pt-8 text-center">
          <p className="text-[13px] text-agro-footer-text">
            &copy; {new Date().getFullYear()} Agro Express PY. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
