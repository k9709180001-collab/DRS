import React from 'react';
import { Calendar, FileText, Compass, Globe } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, HISTORY_MILESTONES } from '../data';
import { TiltCard } from './TiltCard';

const ICON_MAP = {
  calendar: Calendar,
  doc: FileText,
  yard: Compass,
  globe: Globe
};

export const MissionSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#053559]/58 via-[#042847]/68 to-[#031F3A]/72 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column — About DRS Heading */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#7DD3FC]">
              About DRS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(1,12,26,0.55)]">
              Naval architects{' '}
              <span className="block text-[#FF7A1A]">who have built and run ships.</span>
            </h2>
          </div>

          {/* Right Column — High-Contrast DRS Marine Consultancy Card + 4 Highlights */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl bg-[#031D36]/86 backdrop-blur-2xl border border-[#38BDF8]/30 shadow-2xl shadow-[#010A16]/55 p-6 sm:p-8 space-y-4 text-[#F0F9FF] text-base sm:text-[17px] leading-relaxed">
              <p>
                <strong className="text-white font-semibold">DRS Marine Consultancy</strong> is a
                ship design and consultancy company managed by naval architects and marine industry
                professionals with decades of experience. We provide state-of-the-art,
                cost-effective shipbuilding consultancy, and our engineering solutions help clients
                increase productivity, accelerate projects and gain a competitive edge.
              </p>
              <p className="text-[#DCEEFF]">
                Our services cover new ship construction, new building supervision, marine project
                management, vessel management, manpower planning and supply, marine and offshore
                surveys, inspections and audits, marine management systems, installations and
                repairs, supplies and logistics, and execution of defence projects.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2 tilt-stage">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <TiltCard
                    key={item.text}
                    intensity={8}
                    className="rounded-2xl glass-panel p-4 flex flex-col gap-3"
                  >
                    <Icon className="w-5 h-5 text-[#FF8A3D]" />
                    <p className="text-sm text-[#EBF6FF] leading-snug font-medium">{item.text}</p>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <ol
          aria-label="Company history"
          className="grid md:grid-cols-3 gap-4 mt-14 tilt-stage"
        >
          {HISTORY_MILESTONES.map((step) => (
            <li key={step.period}>
              <TiltCard intensity={7} className="h-full rounded-2xl glass-panel p-6">
                <span className="font-display font-extrabold text-3xl text-[#FF8A3D] block mb-2 tabular-nums">
                  {step.period}
                </span>
                <p className="text-[#CDE6F9] text-sm sm:text-base leading-relaxed">{step.text}</p>
              </TiltCard>
            </li>
          ))}
        </ol>

        {/* MMB Feature Highlight */}
        <TiltCard
          intensity={4}
          className="mt-4 rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/35 bg-gradient-to-r from-[#0A5A94]/82 via-[#074473]/84 to-[#052E52]/88 backdrop-blur-xl shadow-2xl shadow-[#010C18]/45"
        >
          <div className="grid md:grid-cols-[auto_1fr] gap-5 md:gap-8 items-center">
            <div>
              <span className="font-display font-extrabold text-4xl sm:text-6xl text-white leading-none block">
                ~150
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC] mt-1.5 block">
                Vessels registered
              </span>
            </div>
            <p className="text-[#E6F4FF] text-sm sm:text-base leading-relaxed font-medium">
              Inland vessels plying in the jurisdiction of the Maharashtra Maritime Board must be
              registered through the Regional Port Officer. We specialise in preparing the technical
              drawings and documents that registration requires.
            </p>
          </div>
        </TiltCard>
      </div>
    </section>
  );
};
