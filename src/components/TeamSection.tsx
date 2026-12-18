import React from 'react';
import { Mail, Award } from 'lucide-react';
import { CLIENT_LOGOS, COMPANY_INFO, LEADER_PROFILE } from '../data';
import { TiltCard } from './TiltCard';

export const TeamSection: React.FC = () => {
  return (
    <>
      <section
        id="team"
        className="py-20 sm:py-28 bg-gradient-to-b from-[#021024]/76 to-[#010D1E]/82 relative"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4 mb-10">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
              Leadership
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.04] tracking-tight text-white">
              The naval architect{' '}
              <span className="block text-[#FF7A1A]">behind the thinking.</span>
            </h2>
          </div>

          {/* Leader Profile Card */}
          <TiltCard
            intensity={4}
            className="max-w-4xl rounded-3xl glass-panel p-6 sm:p-8"
          >
            <article className="grid sm:grid-cols-[220px_1fr] gap-6 sm:gap-9 items-start">
              <div className="rounded-2xl overflow-hidden border-2 border-[#38BDF8]/35 bg-white shadow-xl">
                <img
                  src={LEADER_PROFILE.image}
                  alt={`${LEADER_PROFILE.name}, ${LEADER_PROFILE.role}`}
                  width={480}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full sm:w-[220px] aspect-square object-cover"
                />
              </div>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#7DD3FC] font-semibold">
                  <Award className="w-4 h-4 text-[#FF8A3D]" />
                  <span>IIT Kharagpur · M.Tech Naval Architecture</span>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {LEADER_PROFILE.name}
                </h3>
                <p className="text-[#FF8A3D] font-semibold text-base">{LEADER_PROFILE.role}</p>
                <p className="text-[#C8E2F6] text-sm sm:text-base leading-relaxed">
                  {LEADER_PROFILE.bio}
                </p>
              </div>
            </article>
          </TiltCard>

          {/* Quality Policy Split */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mt-20 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold">
                Quality policy
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] tracking-tight text-white">
                Customer satisfaction{' '}
                <span className="block text-[#FF7A1A]">is our first priority.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[#C8E2F6] text-base leading-relaxed">
              <p>
                We are dedicated to quality and continuous improvement in our processes for all our
                stakeholders. We commit to understanding our customers&apos; requirements and
                delivering to their expectations on time, every time.
              </p>
              <p>
                Our primary goal is a high standard of quality, environmental protection, and
                the occupational health and safety of our staff in all our business practices and
                operations. We value our clients&apos; privacy and build long-term relationships by
                being a trustworthy partner as well as an efficient one.
              </p>
            </div>
          </div>

          {/* 11 Real Client Logos (crisp white tiles keep original corporate colors clear) */}
          <div className="mt-16">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold mb-5">
              Our clients
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 tilt-stage">
              {CLIENT_LOGOS.map((client) => (
                <li key={client.name}>
                  <TiltCard
                    intensity={8}
                    className="rounded-xl bg-white p-2.5 h-full flex items-center justify-center border border-[#7DD3FC]/30 shadow-lg"
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      width={270}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[27/16] object-contain"
                    />
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section
        id="career"
        className="py-20 sm:py-24 bg-[#010D1E]/82 relative"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <TiltCard
            intensity={5}
            className="max-w-2xl rounded-3xl p-8 sm:p-10 glass-panel border border-[#38BDF8]/28 space-y-5"
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7DD3FC] font-semibold block">
              Career
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight text-white">
              Work <span className="text-[#FF7A1A]">with us.</span>
            </h2>
            <p className="text-[#C8E2F6] text-base leading-relaxed">
              DRS offers a challenging and rewarding career to talented people with the
              determination to achieve in a fast-paced environment. Our variety of projects and work
              with major players in the industry give you room to keep growing, with a
              competitive package and performance-based compensation.
            </p>
            <p className="text-[#7DD3FC] text-sm font-medium">Send your resume and job application to</p>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-2.5 font-display font-bold text-lg sm:text-2xl text-[#FF8A3D] hover:text-[#FDBA74] transition-colors break-all"
            >
              <Mail className="w-5 h-5 shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </TiltCard>
        </div>
      </section>
    </>
  );
};
