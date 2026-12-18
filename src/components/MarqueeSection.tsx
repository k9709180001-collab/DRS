import React from 'react';
import { Anchor } from 'lucide-react';
import { MARQUEE_WORDS } from '../data';

export const MarqueeSection: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative border-y border-white/15 bg-[#06426E]/68 backdrop-blur-md overflow-hidden py-5 shadow-inner"
    >
      <div className="animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_WORDS.map((word, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="inline-flex items-center gap-8 pr-8 font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight text-white whitespace-nowrap"
              >
                <Anchor className="w-6 h-6 text-[#FDBA74] shrink-0" />
                <span>{word}.</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
