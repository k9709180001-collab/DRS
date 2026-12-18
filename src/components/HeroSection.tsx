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

  const controlSpec = MODEL_CONTROLS[activeGeometry];
  const currentMode = activeGeometry === 'hull' ? hullView : modelMode;

  return (
    <section
      id="top"
      className="relative overflow-hidden lg:pt-16 lg:pb-24 lg:min-h-[calc(100vh-88px)] lg:flex lg:items-center"
    >
      {/* Subtle bright 3D Flash light beam across hero on first load */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent hero-flash-beam"
      />

      {/* =========================================================
          DEDICATED MOBILE / TABLET HERO (below lg)
          Top compact DRS Marine header -> Open unobstructed 3D ship
          showcase window -> Compact control dock + CTAs above fold
         ========================================================= */}
      <div className="lg:hidden flex flex-col justify-between min-h-[calc(100svh-80px)] px-3 min-[360px]:px-4 pt-2.5 pb-2.5 min-[360px]:pt-4 min-[360px]:pb-5">
        {/* Top Compact Brand Identity — Immediately reads as DRS Marine Consultancy */}
        <div className="space-y-1 min-[360px]:space-y-1.5 text-center">
          <p className="font-mono-tech text-[10.5px] min-[360px]:text-[11px] font-semibold uppercase tracking-[0.16em] min-[360px]:tracking-[0.18em] text-[#BAE6FD] drop-shadow-[0_2px_8px_rgba(2,20,40,0.65)]">
            DRS Marine Consultancy · Mumbai
          </p>
          <h1 className="font-hero-display font-extrabold text-[clamp(1.5rem,6.4vw,2.35rem)] leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_3px_16px_rgba(2,20,40,0.65)] text-balance">
            Marine Engineering{' '}
            <span className="text-[#FF8A3D]">&amp; Ship Design.</span>
          </h1>
        </div>

        {/* Unobstructed Open Window for the Live 3D Marine Simulation */}
        <div className="flex-1 min-h-[145px] min-[360px]:min-h-[205px] max-h-[340px]" aria-hidden="true" />

        {/* Compact Bottom Glass Control Dock & Primary CTAs (Above the Fold) */}
        <div className="rounded-2xl bg-[#031F3A]/88 border border-white/15 shadow-2xl shadow-[#010B18]/45 p-2.5 min-[360px]:p-3.5 space-y-2 min-[360px]:space-y-2.5">
          {/* Active Vessel Spec Line */}
          <div className="flex items-center justify-between gap-2 text-[10.5px] min-[360px]:text-[11px] font-mono-tech">
            <span className="inline-flex items-center gap-1 text-[#BAE6FD] font-semibold uppercase tracking-wider shrink-0">
              <Compass className="w-3.5 h-3.5 text-[#FF8A3D]" />
              Live
            </span>
            <span className="text-white font-semibold truncate">
              {activeMeta.label} · {activeMeta.shortSpec}
            </span>
          </div>

          {/* All 6 Marine Models — Easy 1-tap 3x2 / 2x3 Grid */}
          <div
            role="group"
            aria-label="Select 3D marine simulation"
            className="grid grid-cols-3 gap-1 min-[360px]:gap-1.5"
          >
            {GEOMETRY_OPTIONS.map((opt) => {
              const active = activeGeometry === opt.type;
              const standardLabel = opt.label
                .replace('Ship Hull Lines', 'Hull Lines')
                .replace('4 m Mooring Buoy', 'Mooring Buoy')
                .replace('Harbour Tug 2', 'Harbour Tug');
              const compactLabel = standardLabel
                .replace('Jack-Up Barge', 'Jack-Up')
                .replace('Mooring Buoy', 'Buoy')
                .replace('Crane Barge', 'Crane')
                .replace('Harbour Tug', 'Tug');
              return (
                <button
                  key={opt.type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeGeometry(opt.type)}
                  className={`px-1 min-[360px]:px-1.5 py-1.5 min-[360px]:py-2 rounded-xl text-[10.5px] min-[360px]:text-[11px] font-semibold leading-tight border transition-all cursor-pointer text-center truncate ${
                    active
                      ? 'bg-[#F97316] border-[#F97316] text-white shadow-sm shadow-[#F97316]/35'
                      : 'bg-[#052E52]/70 border-white/18 text-white/90 hover:border-[#7DD3FC]/55'
                  }`}
                >
                  <span className="min-[360px]:hidden">{compactLabel}</span>
                  <span className="hidden min-[360px]:inline">{standardLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Contextual Engineering Mode Switcher */}
          <div
            role="group"
            aria-label={controlSpec.ariaLabel}
            className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#02192E]/75 border border-white/12"
          >
            {controlSpec.options.map((opt) => {
              const active = currentMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeModelMode(opt.id)}
                  className={`px-0.5 min-[360px]:px-1 py-1.5 rounded-lg text-[10px] min-[360px]:text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#0284C7] text-white shadow-sm'
                      : 'text-[#CBE6FA] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Primary & Secondary CTAs Side-by-Side (Leave right breathing room for 3D icon on scroll) */}
          <div className="grid grid-cols-2 gap-1.5 min-[360px]:gap-2 pt-0.5">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-1 min-[360px]:gap-1.5 px-2.5 min-[360px]:px-3 py-2 min-[360px]:py-2.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-xs sm:text-sm shadow-md shadow-[#F97316]/30 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 shrink-0" />
            </button>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-1 min-[360px]:gap-1.5 px-2.5 min-[360px]:px-3 py-2 min-[360px]:py-2.5 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
              <span>Services</span>
            </a>
          </div>
        </div>
      </div>

      {/* Concise Mobile-Only Intro Summary Below the First Screen Fold */}
      <div className="lg:hidden px-4 pb-8 pt-2">
        <div className="rounded-2xl bg-[#042B47]/80 border border-white/12 px-4 py-3.5 text-center space-y-1.5">
          <p className="text-sm font-semibold text-white">
            It is not about ideas. It is about making ideas happen.
          </p>
          <p className="text-xs sm:text-sm text-[#D6ECFC] leading-relaxed">
            Naval architects and marine engineers who have sailed on ships, managed them and led
            shipbuilding projects since 2010.
          </p>
        </div>
      </div>

      {/* =========================================================
          DESKTOP HERO (lg+) — Preserved 100% unchanged
         ========================================================= */}
      <div className="hidden lg:block max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Copy — Right side intentionally open for the live 3D marine simulation */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#93D5FA]">
              Ship design, naval architecture and marine consultancy in Mumbai
            </p>

            <p className="font-hero-display font-extrabold text-[clamp(2.65rem,7.2vw,6.2rem)] leading-[0.98] tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(3,30,52,0.35)]">
              Making ideas{' '}
              <span className="block text-[#FF7A1A]">
                happen.
              </span>
            </p>

            <p className="text-base sm:text-lg text-[#E0F2FE]/95 max-w-xl lg:max-w-[500px] leading-relaxed drop-shadow-[0_2px_10px_rgba(3,30,52,0.28)]">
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
                className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full sm:max-w-[470px]"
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
            </div>
          </div>

          {/* Right spacer on desktop so the live 3D simulation commands clean open sky space */}
          <div className="hidden lg:block lg:col-span-6 h-[440px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
