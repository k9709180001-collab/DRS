import React from 'react';
import { FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import { FEATURED_REPORT } from '../data';
import { TiltCard } from './TiltCard';

export const FeaturedReportSection: React.FC = () => {
  return (
    <section
      id="report"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#031F3B]/54 to-[#031932]/62 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
              Featured Engineering Report · {FEATURED_REPORT.docNo}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
              {FEATURED_REPORT.title}{' '}
              <span className="block text-[#38BDF8]">verified by FEA.</span>
            </h2>
            <p className="text-[#CDE6F9] text-base sm:text-lg leading-relaxed">
              Client: <strong className="text-white">{FEATURED_REPORT.client}</strong> ·{' '}
              {FEATURED_REPORT.rev} · Reference drawing {FEATURED_REPORT.drawingRef}.
            </p>
          </div>

          <a
            href={FEATURED_REPORT.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-[#0284C7] hover:bg-[#0EA5E9] text-white font-semibold text-sm sm:text-base glow-sky flash-sweep transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <FileText className="w-4 h-4" />
            <span>Open 28-Page PDF Report</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Metrics + Visual Split */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Metrics & Metocean */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4 tilt-stage">
              {FEATURED_REPORT.metrics.map((metric) => (
                <TiltCard
                  key={metric.label}
                  intensity={8}
                  className="rounded-2xl glass-panel p-6"
                >
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC] font-semibold">
                    {metric.label}
                  </p>
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm text-[#C4E1F6] mt-1.5 leading-snug">{metric.detail}</p>
                </TiltCard>
              ))}
            </div>

            <div className="rounded-2xl glass-panel p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-[#FF8A3D]" />
                <h3 className="font-display font-bold text-white text-lg">
                  Metocean Design Parameters
                </h3>
              </div>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                {FEATURED_REPORT.metocean.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs font-mono-tech uppercase tracking-wider text-[#7DD3FC]">
                      {row.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-semibold text-white mt-0.5 tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: FEA Buoy Image + Report Summary */}
          <div className="lg:col-span-5 flex flex-col gap-4 tilt-stage">
            <TiltCard
              intensity={7}
              className="flex-1 rounded-3xl glass-panel border border-[#FF7A1A]/30 p-3 flex flex-col"
            >
              <div className="rounded-2xl overflow-hidden bg-white border border-white/20 flex-1 min-h-[240px] flex items-center justify-center">
                <img
                  src={FEATURED_REPORT.previewImage}
                  alt="Structural finite element analysis of 4 m mooring buoy"
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[340px] object-contain p-2"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF8A3D] font-semibold">
                    Doc {FEATURED_REPORT.docNo}
                  </p>
                  <p className="font-display font-bold text-white text-base">
                    4 m Steel Mooring Buoy FEA Model
                  </p>
                </div>
                <a
                  href={FEATURED_REPORT.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full border border-[#38BDF8]/55 text-xs font-semibold text-[#7DD3FC] hover:bg-[#0284C7] hover:text-white transition-colors whitespace-nowrap"
                >
                  View PDF
                </a>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
