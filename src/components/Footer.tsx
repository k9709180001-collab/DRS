import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { COMPANY_INFO, SERVICE_TABS } from '../data';
import { ServiceTab } from '../types';
import { DeepCurrentFlow } from './DeepCurrentFlow';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    ariaLabel: 'DRS Marine Consultancy on LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    )
  },
  {
    name: 'Twitter',
    href: 'https://x.com/',
    ariaLabel: 'DRS Marine Consultancy on Twitter / X',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    ariaLabel: 'DRS Marine Consultancy on Facebook',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
      </svg>
    )
  },
  {
    name: 'Google Maps',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.mumbaiOffice)}`,
    ariaLabel: 'View DRS Marine Consultancy Mumbai office on Google Maps',
    icon: <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
  }
];

interface FooterProps {
  onSelectService?: (serviceId: ServiceTab['id']) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (id: ServiceTab['id']) => {
    onSelectService?.(id);
    const section = document.getElementById('services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 bg-gradient-to-b from-[#020C1D] via-[#010712] to-[#00040B] pt-16 pb-10 overflow-hidden">
      {/* Animated Deep-Sea Current Top Boundary Flash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] footer-caustic-line z-20"
      />

      {/* Deep-Ocean Underwater Current Flow Visualization */}
      <DeepCurrentFlow />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-5">
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7DD3FC] mb-3">
                Connect with us
              </h3>
              <p className="text-sm text-[#E0F2FE]/90 leading-relaxed max-w-xs">
                {COMPANY_INFO.slogan}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  title={item.name}
                  className="w-11 h-11 rounded-full bg-[#041932]/85 border border-[#7DD3FC]/30 text-[#E0F2FE] hover:text-white hover:border-[#38BDF8] hover:bg-[#073059] hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] transition-all duration-200 inline-flex items-center justify-center backdrop-blur-md hover:-translate-y-0.5"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7DD3FC] mb-4">
              Quick links
            </h3>
            <ul className="space-y-2 text-sm text-[#E0F2FE]">
              <li><a href="#about" className="hover:text-[#FDBA74] transition-colors">About us</a></li>
              <li><a href="#process" className="hover:text-[#FDBA74] transition-colors">Process</a></li>
              <li><a href="#report" className="hover:text-[#FDBA74] transition-colors">Engineering report</a></li>
              <li><a href="#projects" className="hover:text-[#FDBA74] transition-colors">Projects</a></li>
              <li><a href="#team" className="hover:text-[#FDBA74] transition-colors">Team</a></li>
              <li><a href="#career" className="hover:text-[#FDBA74] transition-colors">Career</a></li>
              <li><a href="#faq" className="hover:text-[#FDBA74] transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-[#FDBA74] transition-colors">Contact us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7DD3FC] mb-4">
              Our services
            </h3>
            <ul className="space-y-2 text-sm text-[#E0F2FE]">
              {SERVICE_TABS.map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(tab.id)}
                    className="hover:text-[#FDBA74] transition-colors text-left cursor-pointer"
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7DD3FC] mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E0F2FE]">
              <li>{COMPANY_INFO.mumbaiOffice}</li>
              <li>
                <a href={COMPANY_INFO.phoneHref} className="hover:text-[#FDBA74] transition-colors font-medium">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.emailHref} className="hover:text-[#FDBA74] transition-colors break-all">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#BAE6FD]">
          <span>© 2026 DRS Marine Consultancy. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span>
              Powered by{' '}
              <a
                href="https://susadhan.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-[#FF8A3D] underline decoration-[#38BDF8]/60 hover:decoration-[#FF8A3D] underline-offset-4 transition-colors"
              >
                Susadhan
              </a>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-full border border-white/25 hover:border-[#7DD3FC] hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 select-none text-center relative"
        >
          <div className="relative inline-block">
            <div className="font-display font-extrabold text-[clamp(2.35rem,11.2vw,10.5rem)] leading-[0.88] tracking-tight uppercase whitespace-nowrap bg-gradient-to-b from-white via-[#D6E8F8] via-56% to-[#050C17] bg-clip-text text-transparent">
              DRS Marine
            </div>
            {/* Bioluminescent Underwater Current Flash Sweeping Across DRS MARINE */}
            <div className="pointer-events-none absolute inset-0 font-display font-extrabold text-[clamp(2.35rem,11.2vw,10.5rem)] leading-[0.88] tracking-tight uppercase whitespace-nowrap drs-current-sheen drop-shadow-[0_0_24px_rgba(56,189,248,0.42)]">
              DRS Marine
            </div>
          </div>
          <div className="font-display font-extrabold text-[clamp(2.35rem,11.2vw,10.5rem)] leading-[0.8] tracking-tight uppercase whitespace-nowrap -mt-1 scale-y-[-0.38] origin-top bg-gradient-to-b from-white/26 via-[#38BDF8]/12 to-transparent bg-clip-text text-transparent opacity-65 blur-[0.8px]">
            DRS Marine
          </div>
        </div>
      </div>
    </footer>
  );
};
