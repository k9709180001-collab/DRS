import React, { useEffect, useRef, useState } from 'react';
import { SceneConfig } from '../types';
import {
  DEFAULT_SCENE_CONFIG,
  GEOMETRY_OPTIONS,
  SCENE_CONSTANTS,
  THEME_PALETTES,
  clampRotationSpeed
} from '../utils/sceneMath';
import { SlidersHorizontal, X, RefreshCw } from 'lucide-react';

interface SceneControlsProps {
  config: SceneConfig;
  onChange: (config: SceneConfig) => void;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export const SceneControls: React.FC<SceneControlsProps> = ({
  config,
  onChange,
  isOpen,
  onToggle,
  onClose
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pastMobileHero, setPastMobileHero] = useState(false);
  const themeList = Object.values(THEME_PALETTES);

  useEffect(() => {
    const onScroll = () => setPastMobileHero(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={containerRef}
      className={`fixed bottom-4 right-4 sm:bottom-20 sm:right-5 z-50 flex flex-col items-end transition-opacity duration-200 ${
        pastMobileHero || isOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'
      }`}
    >
      {isOpen && (
        <div
          id="scene-controls-panel"
          role="dialog"
          aria-label="DRS Marine 3D Simulator Controls"
          className="mb-3 w-[calc(100vw-2.5rem)] max-w-[348px] max-h-[calc(100vh-12rem)] flex flex-col glass-panel-heavy rounded-2xl animate-fadeIn border border-[#38BDF8]/35 overflow-hidden"
        >
          {/* Sticky Header so Close button is NEVER hidden */}
          <div className="shrink-0 flex items-center justify-between border-b border-white/12 px-4 py-3 bg-[#04213D]/95">
            <div className="flex items-center gap-2 text-xs font-mono-tech font-semibold text-white">
              <SlidersHorizontal className="w-4 h-4 text-[#38BDF8]" />
              <span>Marine 3D Simulator</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Marine 3D Simulator"
              className="p-1.5 rounded-lg text-[#9CC5E3] hover:text-white hover:bg-white/12 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-y-auto px-4 py-3.5 space-y-3.5 text-xs font-mono-tech">
            {/* Project Simulation Switcher */}
            <div>
              <div className="text-[#7DD3FC] font-semibold mb-2">Project Simulation</div>
              <div className="grid grid-cols-2 gap-1.5">
                {GEOMETRY_OPTIONS.map((g) => {
                  const active = config.geometry === g.type;
                  return (
                    <button
                      key={g.type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChange({ ...config, geometry: g.type, modelMode: g.type === 'hull' ? config.hullView : 'overview' })}
                      className={`px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#F97316] border-[#F97316] text-white font-semibold shadow-sm'
                          : 'bg-[#04213D]/78 border-[#7DD3FC]/20 text-[#D8EEFF] hover:border-[#38BDF8] hover:bg-[#07345E]'
                      }`}
                    >
                      <span className="block truncate">{g.label}</span>
                      <span
                        className={`block text-[10px] truncate mt-0.5 ${
                          active ? 'text-white/85' : 'text-[#89B5D6]'
                        }`}
                      >
                        {g.shortSpec}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lighting Mood Selector */}
            <div>
              <div className="text-[#7DD3FC] font-semibold mb-2">Lighting Mood</div>
              <div className="grid grid-cols-2 gap-1.5">
                {themeList.map((t, idx) => {
                  const active = config.theme === t.id;
                  const spanClass =
                    idx === themeList.length - 1 && themeList.length % 2 === 1 ? 'col-span-2' : '';
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChange({ ...config, theme: t.id })}
                      className={`${spanClass} px-2.5 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0284C7] border-[#38BDF8] text-white font-semibold'
                          : 'bg-[#04213D]/78 border-[#7DD3FC]/20 text-[#D8EEFF] hover:border-[#38BDF8]'
                      }`}
                    >
                      <span className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/80"
                          style={{ backgroundColor: t.hexA }}
                        />
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/80"
                          style={{ backgroundColor: t.hexB }}
                        />
                      </span>
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wireframe Mesh Toggle */}
            <div className="pt-2.5 flex items-center justify-between border-t border-white/12">
              <span className="text-[#D8EEFF] font-semibold">Blueprint Wireframe</span>
              <button
                type="button"
                aria-pressed={config.wireframe}
                aria-label="Toggle Blueprint Wireframe"
                onClick={() => onChange({ ...config, wireframe: !config.wireframe })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  config.wireframe
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-[#04213D]/80 text-[#D8EEFF] border border-[#7DD3FC]/25 hover:border-[#38BDF8]'
                }`}
              >
                {config.wireframe ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Wave & Motion Speed Slider */}
            <div>
              <div className="flex justify-between text-[#D8EEFF] font-semibold mb-1.5 tabular-nums">
                <label htmlFor="rotation-momentum-slider">Wave &amp; Motion Speed</label>
                <span className="text-[#38BDF8]">{config.rotationSpeed.toFixed(1)}x</span>
              </div>
              <input
                id="rotation-momentum-slider"
                type="range"
                min={SCENE_CONSTANTS.minRotationSpeed}
                max={SCENE_CONSTANTS.maxRotationSpeed}
                step="0.2"
                value={config.rotationSpeed}
                onChange={(e) =>
                  onChange({
                    ...config,
                    rotationSpeed: clampRotationSpeed(parseFloat(e.target.value))
                  })
                }
                className="w-full accent-[#F97316] h-1.5 bg-white/15 rounded-lg cursor-pointer"
              />
            </div>

            {/* Reset Button */}
            <button
              type="button"
              onClick={() => onChange({ ...DEFAULT_SCENE_CONFIG })}
              className="w-full py-2.5 rounded-lg bg-white/10 text-white hover:bg-white/18 flex items-center justify-center gap-2 transition-colors border border-white/20 font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Simulation</span>
            </button>
          </div>
        </div>
      )}

      <button
        id="btn-floating-scene-controls"
        type="button"
        aria-expanded={isOpen}
        aria-controls="scene-controls-panel"
        aria-label={isOpen ? 'Hide Marine 3D Simulator' : 'Open Marine 3D Simulator'}
        onClick={onToggle}
        className={`h-11 w-11 sm:w-auto sm:px-4 rounded-full border shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs font-mono-tech font-semibold whitespace-nowrap cursor-pointer ${
          isOpen
            ? 'bg-[#F97316] text-white border-[#F97316]'
            : 'bg-[#042340]/88 text-white border-[#38BDF8]/45 hover:border-[#F97316] hover:text-[#FF8A3D] backdrop-blur-md'
        }`}
      >
        <SlidersHorizontal className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
        <span className="hidden sm:inline">3D Studio</span>
      </button>
    </div>
  );
};
