import React from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#010712] border-t border-[#38BDF8]/22 pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <a
              href="#top"
              className="inline-flex items-center bg-white rounded-2xl px-4 py-2.5 shadow-md hover:scale-[1.02] transition-transform"
            >
              <img
                src={COMPANY_INFO.logo}
                alt="DRS Marine Consultancy"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#E0F2FE] leading-relaxed max-w-xs">
              {COMPANY_INFO.slogan}
            </p>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#7DD3FC] mb-4">
              Quick links
            </h3>
            <ul className="space-y-2 text-sm text-[#E0F2FE]">
              <li><a href="#about" className="hover:text-[#FDBA74] transition-colors">About us</a></li>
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
              <li><a href="#services" className="hover:text-[#FDBA74] transition-colors">Design &amp; Engineering</a></li>
              <li><a href="#services" className="hover:text-[#FDBA74] transition-colors">New Building Projects</a></li>
              <li><a href="#services" className="hover:text-[#FDBA74] transition-colors">Naval Architect Services</a></li>
              <li><a href="#services" className="hover:text-[#FDBA74] transition-colors">Marine &amp; Engineering Services</a></li>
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
          <span>© 2026 D R S Marine Consultancy. All rights reserved.</span>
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
          className="mt-10 select-none text-center"
        >
          <div className="font-display font-extrabold text-[clamp(2.35rem,11.2vw,10.5rem)] leading-[0.88] tracking-tight uppercase whitespace-nowrap bg-gradient-to-b from-white via-[#D6E8F8] via-56% to-[#050C17] bg-clip-text text-transparent">
            DRS Marine
          </div>
          <div className="font-display font-extrabold text-[clamp(2.35rem,11.2vw,10.5rem)] leading-[0.8] tracking-tight uppercase whitespace-nowrap -mt-1 scale-y-[-0.38] origin-top bg-gradient-to-b from-white/24 via-white/6 to-transparent bg-clip-text text-transparent opacity-60 blur-[0.8px]">
            DRS Marine
          </div>
        </div>
      </div>
    </footer>
  );
};
