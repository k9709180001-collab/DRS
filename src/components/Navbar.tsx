import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, MessageCircle, ArrowUpRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, SERVICE_TABS } from '../data';
import { ServiceTab } from '../types';

interface NavbarProps {
  onOpenQuote: () => void;
  onSelectService?: (serviceId: ServiceTab['id']) => void;
}

const LEFT_NAV_ITEMS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' }
];

const RIGHT_NAV_ITEMS = [
  { href: '#process', label: 'Process' },
  { href: '#projects', label: 'Projects' },
  { href: '#team', label: 'Team' },
  { href: '#career', label: 'Career' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote, onSelectService }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [depthAlpha, setDepthAlpha] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setServicesPinned(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setServicesPinned(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setServicesPinned(false);
  };

  const handleServicePick = (id: ServiceTab['id']) => {
    onSelectService?.(id);
    setServicesOpen(false);
    setServicesPinned(false);
    setMenuOpen(false);
    setMobileServicesOpen(false);
    const section = document.getElementById('services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Smooth ocean dive tint on navbar: surface blue (#085285) -> abyssal midnight (#011022)
  const r = Math.round(8 + (1 - 8) * depthAlpha);
  const g = Math.round(82 + (16 - 82) * depthAlpha);
  const b = Math.round(133 + (34 - 133) * depthAlpha);
  const navBg = `rgba(${r}, ${g}, ${b}, 0.92)`;

  const linkClass =
    'px-2 xl:px-2.5 py-2 rounded-full text-sm font-semibold text-white/95 hover:text-[#FF8A3D] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0';

  return (
    <header
      style={{ backgroundColor: navBg }}
      className={`sticky top-0 backdrop-blur-xl border-b border-white/12 shadow-lg shadow-[#010B18]/35 transition-colors duration-300 ${
        menuOpen ? 'z-[60]' : 'z-40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[80px] sm:h-[88px] flex items-center justify-between gap-3">
        {/* Official DRS Marine Logo inside crisp white badge */}
        <a
          href="#top"
          aria-label="DRS Marine Consultancy home"
          className="inline-flex items-center shrink-0 bg-white rounded-xl px-2.5 py-1 shadow-md hover:scale-[1.02] transition-transform"
        >
          <img
            src={COMPANY_INFO.logo}
            alt="DRS Marine Consultancy"
            width={215}
            height={104}
            decoding="async"
            fetchPriority="high"
            className="h-12 sm:h-14 lg:h-[56px] w-auto object-contain"
          />
        </a>

        {/* Desktop Nav — matches exact drsmarineconsultancy.in order with Services dropdown */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5"
        >
          {LEFT_NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}

          {/* Services Dropdown Submenu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => {
              if (!servicesPinned) setServicesOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => {
                if (servicesPinned) {
                  setServicesPinned(false);
                  setServicesOpen(false);
                } else {
                  setServicesPinned(true);
                  setServicesOpen(true);
                }
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                servicesOpen
                  ? 'bg-white/16 text-white'
                  : 'text-white/95 hover:text-[#FF8A3D] hover:bg-white/10'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#FF8A3D]' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Services submenu"
                className="absolute left-0 top-full pt-2 w-64 z-50 animate-fadeIn"
              >
                <div className="rounded-2xl bg-[#0B4D7A]/96 backdrop-blur-2xl border border-white/18 shadow-2xl shadow-[#010914]/65 p-2 space-y-0.5">
                  {SERVICE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        setServicesPinned(false);
                        handleServicePick(tab.id);
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white/95 hover:text-[#FF8A3D] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {RIGHT_NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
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

      {/* Mobile Drawer — with collapsible Services submenu + Process & Career */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/15 bg-[#053357] px-5 py-4 space-y-1 animate-fadeIn shadow-xl max-h-[calc(100vh-80px)] overflow-y-auto"
        >
          {LEFT_NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white hover:bg-white/10 hover:text-[#FF8A3D] transition-colors"
            >
              {item.label}
            </a>
          ))}

          {/* Mobile Services expandable submenu */}
          <div>
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? 'rotate-180 text-[#FF8A3D]' : ''
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 mt-1 space-y-1 border-l border-white/15 ml-4">
                {SERVICE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleServicePick(tab.id)}
                    className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#DCEEFF] hover:bg-white/10 hover:text-[#FF8A3D] transition-colors cursor-pointer"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {RIGHT_NAV_ITEMS.map((item) => (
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
