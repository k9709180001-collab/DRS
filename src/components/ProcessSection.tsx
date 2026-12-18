import React from 'react';
import { PROCESS_STEPS } from '../data';
import { TiltCard } from './TiltCard';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#031932]/62 to-[#02142A]/70 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
            How a project runs
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
            From concept{' '}
            <span className="block text-[#FF7A1A]">to vessel delivery.</span>
          </h2>
          <p className="text-[#C8E2F6] text-base sm:text-lg leading-relaxed">
            We stay with a vessel from the first requirement to delivery and after.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 tilt-stage">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number}>
              <TiltCard
                intensity={8}
                className="h-full rounded-2xl glass-panel p-6 flex flex-col gap-3"
              >
                <span className="font-display font-extrabold text-4xl leading-none text-outline-orange tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display font-bold text-xl text-white">{step.title}</h3>
                <p className="text-sm text-[#C2DDF2] leading-relaxed">{step.description}</p>
              </TiltCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
