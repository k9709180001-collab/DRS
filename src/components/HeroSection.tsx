import React from 'react';
import { ArrowUpRight, Compass, Layers } from 'lucide-react';
import { GeometryType, HullViewPreset } from '../types';
import { GEOMETRY_OPTIONS, MODEL_CONTROLS } from '../utils/sceneMath';

interface HeroSectionProps {
  onOpenQuote: () => void;
  activeGeometry: GeometryType;
  onChangeGeometry: (geometry: GeometryType) => void;
  hullView: HullViewPreset;
  modelMode: string;
  onChangeModelMode: (mode: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenQuote,
  activeGeometry,
  onChangeGeometry,
  hullView,
  modelMode,
  onChangeModelMode
}) => {
  const activeMeta =
    GEOMETRY_OPTIONS.find((g) => g.type === activeGeometry) ?? GEOMETRY_OPTIONS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:min-h-[calc(100vh-88px)] lg:flex lg:items-center"
    >
      {/* Subtle bright 3D Flash light beam across hero on first load */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent hero-flash-beam"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Copy — Right side intentionally open for the live 3D marine simulation */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#93D5FA]">
              Ship design, naval architecture and marine consultancy in Mumbai
            </p>

            <h1 className="font-hero-display font-extrabold text-[clamp(3.2rem,7.2vw,6.2rem)] leading-[0.98] tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(3,30,52,0.35)]">
              Making ideas{' '}
              <span className="block text-[#FF7A1A]">
                happen.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#E0F2FE]/95 max-w-xl lg:max-w-[500px] leading-relaxed drop-shadow-[0_2px_10px_rgba(3,30,52,0.28)] bg-[#042B47]/72 backdrop-blur-md border border-white/15 rounded-2xl p-4 lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:rounded-none lg:p-0">
              <strong className="text-white font-semibold">
                It is not about ideas. It is about making ideas happen.
              </strong>{' '}
              DRS Marine Consultancy is run by naval architects and marine engineers who have
              sailed on ships, managed them and led shipbuilding projects.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-base shadow-lg shadow-[#F97316]/35 flash-sweep transition-colors cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 bg-[#042B47]/45 hover:bg-white/15 hover:border-white/55 text-white font-semibold text-base backdrop-blur-md transition-colors"
              >
                <Layers className="w-4 h-4 text-[#7DD3FC]" />
                <span>Explore services</span>
              </a>
            </div>

            {/* Live 3D Project Simulation Selector */}
            <div className="pt-2 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  id="sim-model-label"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#BAE6FD]"
                >
                  <Compass className="w-4 h-4 text-[#FF8A3D]" />
                  Live 3D Simulation:
                </span>
                <span className="text-xs font-mono-tech font-semibold text-white">
                  {activeMeta.label} · {activeMeta.shortSpec}
                </span>
              </div>

              <div
                role="group"
                aria-labelledby="sim-model-label"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-[300px] sm:max-w-[470px]"
              >
                {GEOMETRY_OPTIONS.map((opt) => {
                  const active = activeGeometry === opt.type;
                  return (
                    <button
                      key={opt.type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeGeometry(opt.type)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap text-center backdrop-blur-md ${
                        active
                          ? 'bg-[#F97316] border-[#F97316] text-white shadow-md shadow-[#F97316]/35'
                          : 'bg-[#042B47]/55 border-white/25 text-white/95 hover:bg-white/15 hover:border-white/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Contextual engineering controls bar for EVERY active 3D marine model */}
              {(() => {
                const controlSpec = MODEL_CONTROLS[activeGeometry];
                const currentMode = activeGeometry === 'hull' ? hullView : modelMode;
                return (
                  <div className="flex flex-wrap items-center gap-2 pt-1 animate-fadeIn">
                    <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#BAE6FD]">
                      {controlSpec.label}
                    </span>
                    <div
                      role="group"
                      aria-label={controlSpec.ariaLabel}
                      className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#042B47]/60 border border-white/20 backdrop-blur-md"
                    >
                      {controlSpec.options.map((opt) => {
                        const active = currentMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onChangeModelMode(opt.id)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#F97316] text-white shadow-sm'
                                : 'text-white/90 hover:text-white hover:bg-white/12'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Right spacer on desktop so the live 3D simulation commands clean open sky space */}
          <div className="hidden lg:block lg:col-span-6 h-[440px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
