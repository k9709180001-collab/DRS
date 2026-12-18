import React, { useMemo, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { PROJECTS } from '../data';
import { LightboxImage, LightboxModal } from './LightboxModal';
import { TiltCard } from './TiltCard';

export const PortfolioSection: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      PROJECTS.map((p) => ({
        src: p.image,
        title: p.description,
        subtitle: ''
      })),
    []
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#02142A]/70 to-[#021024]/76 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-10">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
            Our projects
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
            Barges, tugs, boats{' '}
            <span className="block text-[#FF7A1A]">and the analysis behind them.</span>
          </h2>
          <p className="text-[#C8E2F6] text-base sm:text-lg">
            Select a picture to enlarge it and inspect the engineering work.
          </p>
        </div>

        {/* 3D Tilt Project Grid — clean visuals with brief engineering captions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 tilt-stage">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              intensity={7}
              className="rounded-2xl glass-panel flex flex-col group overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Enlarge ${project.description}`}
                className="flex flex-col h-full text-left cursor-zoom-in"
              >
                <div className="relative bg-white p-1.5 overflow-hidden border-b border-white/15">
                  <img
                    src={project.image}
                    alt={project.description}
                    width={518}
                    height={345}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[3/2] object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#021224]/85 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                <div className="px-4 py-3.5 flex-1 flex items-center">
                  <p className="text-xs sm:text-[13px] text-[#C8E2F6]/90 leading-relaxed font-normal">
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
