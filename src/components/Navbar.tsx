import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_ITEMS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#report', label: 'Report' },
  { href: '#projects', label: 'Projects' },
  { href: '#team', label: 'Team' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [depthAlpha, setDepthAlpha] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setDepthAlpha(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // Smooth ocean dive tint on navbar: surface blue (#085285) -> abyssal midnight (#011022)
  const r = Math.round(8 + (1 - 8) * depthAlpha);
  const g = Math.round(82 + (16 - 82) * depthAlpha);
  const b = Math.round(133 + (34 - 133) * depthAlpha);
  const navBg = `rgba(${r}, ${g}, ${b}, 0.90)`;

  return (
    <header
      style={{ backgroundColor: navBg }}
      className="sticky top-0 z-30 backdrop-blur-xl border-b border-white/12 shadow-lg shadow-[#010B18]/35 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[80px] sm:h-[88px] flex items-center justify-between gap-4">
        {/* Official DRS Marine Logo inside crisp white badge so full brand colors pop over deep blue header */}
        <a
          href="#top"
          aria-label="DRS Marine Consultancy home"
          className="inline-flex items-center shrink-0 bg-white rounded-xl px-2.5 py-1 shadow-md hover:scale-[1.02] transition-transform"
        >
          <img
            src={COMPANY_INFO.logo}
            alt="DRS Marine Consultancy"
            className="h-12 sm:h-14 lg:h-[58px] w-auto object-contain"
          />
        </a>

        {/* Desktop Nav — crisp white text on deep ocean blue */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 overflow-x-auto max-w-full"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 xl:px-3 py-2 rounded-full text-sm font-semibold text-white/95 hover:text-[#FF8A3D] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FF8A3D] transition-colors whitespace-nowrap mr-1"
          >
            <Phone className="w-4 h-4 text-[#7DD3FC]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#2EE070] text-white inline-flex items-center justify-center shadow-sm transition-transform hover:scale-105 shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold shadow-md shadow-[#F97316]/30 flash-sweep transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-white/10 text-white hover:border-[#7DD3FC] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — matching deep ocean blue */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/15 bg-[#063D63] px-5 py-4 space-y-1 animate-fadeIn shadow-xl"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white hover:bg-white/10 hover:text-[#FF8A3D] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-white/15 flex flex-col gap-2">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
            >
              <Phone className="w-4 h-4 text-[#7DD3FC]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
