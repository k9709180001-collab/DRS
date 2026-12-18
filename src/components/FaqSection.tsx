import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#010D1E]/82 to-[#010A18]/88 relative"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-10">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
            Good to know
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
            Marine consultancy and naval architects{' '}
            <span className="block text-[#FF7A1A]">in Mumbai, India.</span>
          </h2>
        </div>

        <div className="space-y-4 text-[#C8E2F6] text-base leading-relaxed mb-10">
          <p>
            D R S Marine Consultancy is a ship design company and naval architecture firm with its
            office in Mumbai, Maharashtra. Ship owners, shipyards, dredging contractors and offshore
            operators in India and abroad come to us for concept design, basic design and detailed
            production design, class and statutory calculations, and supervision of new building
            projects.
          </p>
          <p>
            Our work covers flat top barges, hopper barges, crane barges, modular jack-up barges,
            tugs, fibre boats, dock gates and mooring buoys. We prepare general arrangement
            drawings, stability booklets, loading manuals, safety plans, mooring analyses and finite
            element analysis reports, and we work to classification society rules and statutory
            requirements such as IMO and MARPOL criteria.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl glass-panel border transition-colors ${
                  expanded ? 'border-[#FF7A1A]/60 shadow-lg shadow-[#00050E]/50' : 'border-[#7DD3FC]/18'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-semibold text-base sm:text-lg text-white leading-snug">
                    {item.question}
                  </span>
                  <span className="text-[#FF8A3D] shrink-0">
                    {expanded ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {expanded && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 text-sm sm:text-base text-[#C2DDF2] leading-relaxed animate-fadeIn"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
