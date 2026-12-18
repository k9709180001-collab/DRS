import React, { useState } from 'react';
import { Plus, Minus, ChevronDown, ChevronUp, MapPin, Anchor, ShieldCheck, Compass } from 'lucide-react';
import { FAQ_ITEMS } from '../data';
import { FaqItem } from '../types';

type FaqFilter = 'All' | FaqItem['category'];

const FAQ_FILTERS: readonly FaqFilter[] = [
  'All',
  'Marine Services',
  'Design & FEA',
  'Registration & Surveys',
  'Company & Contact'
];

const SEO_HIGHLIGHTS = [
  {
    icon: Anchor,
    title: 'Core Marine Services',
    text: 'Ship design, naval architecture, stability booklets, new building supervision, marine surveys and dry dock superintending.'
  },
  {
    icon: Compass,
    title: 'Vessels & Offshore',
    text: 'Flat top barges, hopper barges, crane barges, modular jack-up barges, harbour tugs, fibre boats, dock gates and mooring buoys.'
  },
  {
    icon: ShieldCheck,
    title: 'Approvals & Standards',
    text: 'Maharashtra Maritime Board (MMB), Gujarat Maritime Board, IMO, MARPOL, IS 2062 and classification society rules.'
  },
  {
    icon: MapPin,
    title: 'Regions Served',
    text: 'Mumbai, Navi Mumbai, Thane, Maharashtra, Gujarat, Goa, Indian ports, inland waterways and international projects.'
  }
] as const;

export const FaqSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FaqFilter>('All');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([FAQ_ITEMS[0].id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const visibleItems =
    activeFilter === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeFilter);

  const allVisibleOpen =
    visibleItems.length > 0 && visibleItems.every((item) => openIds.has(item.id));

  const toggleAllVisible = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allVisibleOpen) {
        visibleItems.forEach((item) => next.delete(item.id));
      } else {
        visibleItems.forEach((item) => next.add(item.id));
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#010D1E]/82 to-[#010A18]/88 relative"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-10">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
            Frequently Asked Questions
          </span>
          <h2
            id="faq-heading"
            className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white"
          >
            Ship design, marine services and naval architects{' '}
            <span className="block text-[#FF7A1A]">in Mumbai, India.</span>
          </h2>
        </div>

        <div className="space-y-4 text-[#C8E2F6] text-base leading-relaxed mb-8">
          <p>
            DRS Marine Consultancy is a ship design company, naval architecture firm and marine
            consultancy in Mumbai, Maharashtra. Ship owners, shipyards, dredging contractors, port
            operators and offshore companies across India and internationally rely on our team for
            concept, basic and detailed ship design, class and statutory calculations, FEA and
            mooring analysis, marine surveys and supervision of new building projects.
          </p>
          <p>
            Whether you are searching for marine services in Mumbai, Maharashtra Maritime Board
            (MMB) vessel registration drawings, IMO and MARPOL stability booklets, inclining
            experiments, pre-purchase inspections or offshore engineering, the answers below cover
            our full scope, workflow and how to reach our naval architects directly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {SEO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl glass-panel border border-[#7DD3FC]/16 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-[#7DD3FC]">
                  <Icon className="w-4 h-4 shrink-0" />
                  <h3 className="font-display font-bold text-sm text-white">{item.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-[#BBD8EF]">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter FAQ topics">
            {FAQ_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#FF7A1A] text-white border-[#FF7A1A] shadow-md shadow-[#FF7A1A]/20'
                      : 'bg-[#041D35]/70 text-[#C2DDF2] border-[#7DD3FC]/20 hover:border-[#7DD3FC]/50 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#7DD3FC] hover:text-white transition-colors cursor-pointer"
          >
            {allVisibleOpen ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> Collapse all
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> Expand all
              </>
            )}
          </button>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const expanded = openIds.has(item.id);
            const matchesFilter = activeFilter === 'All' || item.category === activeFilter;

            return (
              <article
                key={item.id}
                className={`rounded-2xl glass-panel border transition-colors ${
                  matchesFilter ? '' : 'hidden'
                } ${
                  expanded
                    ? 'border-[#FF7A1A]/60 shadow-lg shadow-[#00050E]/50'
                    : 'border-[#7DD3FC]/18 hover:border-[#7DD3FC]/35'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]/85">
                      {item.category}
                    </span>
                    <h3 className="font-display font-semibold text-base sm:text-lg text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <span className="text-[#FF8A3D] shrink-0">
                    {expanded ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-label={item.question}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 sm:px-6 pb-5 text-sm sm:text-base text-[#C2DDF2] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
