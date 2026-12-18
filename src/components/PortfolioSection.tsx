import React, { useMemo, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { PROJECTS } from '../data';
import { LightboxImage, LightboxModal } from './LightboxModal';
import { TiltCard } from './TiltCard';

type FilterValue = 'all' | 'done' | 'other';

const FILTERS: readonly { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'done', label: 'Completed' },
  { id: 'other', label: 'Other projects' }
];

export const PortfolioSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.group === filter)),
    [filter]
  );

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      visibleProjects.map((p) => ({
        src: p.image,
        title: p.title,
        subtitle: p.label
      })),
    [visibleProjects]
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#02142A]/70 to-[#021024]/76 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-9">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
            Our projects
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
            Barges, tugs, boats{' '}
            <span className="block text-[#FF7A1A]">and the analysis behind them.</span>
          </h2>
          <p className="text-[#C8E2F6] text-base sm:text-lg">
            Select a picture to enlarge it and inspect the engineering portfolio.
          </p>
        </div>

        {/* Filter Controls */}
        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap gap-2 mb-8"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            const count =
              f.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.group === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap backdrop-blur-md ${
                  active
                    ? 'bg-[#F97316] border-[#F97316] text-white glow-orange'
                    : 'bg-[#031A33]/68 border-[#7DD3FC]/25 text-[#E0F2FE] hover:border-[#38BDF8] hover:bg-[#06294D]/82'
                }`}
              >
                {f.label} <span className="opacity-80 font-mono-tech text-xs">({count})</span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 tilt-stage">
          {visibleProjects.map((project, idx) => (
            <TiltCard
              key={project.id}
              intensity={7}
              className="rounded-2xl glass-panel flex flex-col group overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Enlarge ${project.title}`}
                className="flex flex-col h-full text-left cursor-zoom-in"
              >
                <div className="relative bg-white p-1.5 overflow-hidden border-b border-white/15">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#021224]/85 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col gap-1">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC] font-semibold">
                    {project.label}
                  </span>
                  <h3 className="font-display font-bold text-white text-base leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#BAD8EE] leading-relaxed mt-1">
                    {project.description}
                  </p>
                </div>
              </button>
            </TiltCard>
          ))}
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
