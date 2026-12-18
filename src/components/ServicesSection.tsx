import React, { useState } from 'react';
import { Check, ZoomIn } from 'lucide-react';
import { SERVICE_TABS } from '../data';
import { LightboxImage, LightboxModal } from './LightboxModal';
import { TiltCard } from './TiltCard';
import { ServiceTab } from '../types';

interface ServicesSectionProps {
  activeServiceId?: ServiceTab['id'];
  onChangeService?: (id: ServiceTab['id']) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeServiceId,
  onChangeService
}) => {
  const [internalId, setInternalId] = useState<ServiceTab['id']>(SERVICE_TABS[0].id);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeId = activeServiceId ?? internalId;
  const setActiveId = (id: ServiceTab['id']) => {
    setInternalId(id);
    onChangeService?.(id);
  };

  const activeTab = SERVICE_TABS.find((t) => t.id === activeId) ?? SERVICE_TABS[0];

  const lightboxImages: LightboxImage[] = activeTab.shots.map((shot) => ({
    src: shot.src,
    title: shot.caption,
    subtitle: activeTab.label
  }));

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = SERVICE_TABS[(idx + 1) % SERVICE_TABS.length];
      setActiveId(next.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = SERVICE_TABS[(idx - 1 + SERVICE_TABS.length) % SERVICE_TABS.length];
      setActiveId(prev.id);
    }
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#042646]/44 to-[#031F3B]/54 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
            What we do
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
            From the first lines{' '}
            <span className="block text-[#FF7A1A]">to sea trials.</span>
          </h2>
          <p className="text-[#CDE6F9] text-base sm:text-lg leading-relaxed">
            Concept, basic and detailed ship design, new building supervision, naval architecture
            calculations and shipboard engineering support.
          </p>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Marine consultancy services"
          className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-5"
        >
          {SERVICE_TABS.map((tab, idx) => {
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setActiveId(tab.id);
                  setLightboxIdx(null);
                }}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap backdrop-blur-md ${
                  selected
                    ? 'bg-[#F97316] border-[#F97316] text-white glow-orange'
                    : 'bg-[#042340]/62 border-[#7DD3FC]/28 text-[#E0F2FE] hover:border-[#38BDF8] hover:bg-[#07345C]/80'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="glass-panel-heavy rounded-3xl p-6 sm:p-9 space-y-8 animate-fadeIn"
        >
          <p className="text-[#D6ECFC] text-base sm:text-lg leading-relaxed max-w-4xl">
            {activeTab.summary}
          </p>

          <div
            className={`grid gap-7 ${
              activeTab.groups.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {activeTab.groups.map((group, gIdx) => (
              <div
                key={group.title ?? `group-${gIdx}`}
                className="rounded-2xl bg-[#04203C]/65 border border-[#7DD3FC]/18 p-5 space-y-3"
              >
                {group.title && (
                  <h3 className="font-display font-bold text-white text-base sm:text-lg flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF7A1A] shrink-0" aria-hidden="true" />
                    <span>{group.title}</span>
                  </h3>
                )}
                <ul
                  className={`space-y-2 ${
                    group.twoColumn ? 'sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2.5 sm:space-y-0' : ''
                  }`}
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#CDE6F9] leading-snug"
                    >
                      <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Lightbox-clickable Technical Drawings & Photos (white frame preserves CAD ink contrast) */}
          {activeTab.shots.length > 0 && (
            <div className="pt-2">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-3">
                Technical drawings &amp; reference views (click to enlarge)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 tilt-stage">
                {activeTab.shots.map((shot, sIdx) => (
                  <TiltCard
                    key={shot.src}
                    intensity={7}
                    className="rounded-xl bg-white border border-[#7DD3FC]/35 overflow-hidden group shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(sIdx)}
                      aria-label={`Enlarge ${shot.alt}`}
                      className="relative block w-full text-left cursor-zoom-in"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={600}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[3/2] object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#02172B]/85 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </TiltCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <LightboxModal
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
};
