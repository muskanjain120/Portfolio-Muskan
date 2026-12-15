import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="06"
          eyebrow="Certifications & Achievements"
          heading="Learning, Building, Growing."
          description="Verified coursework certifications, technical workshops, hackathon participation, and campus placement milestones."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.certifications.map((item, idx) => {
            const isAchievement = item.kind === 'Achievement';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <TiltCard
                  maxTilt={5.5}
                  glowColor={
                    isAchievement
                      ? 'rgba(146, 117, 255, 0.18)'
                      : 'rgba(0, 217, 255, 0.15)'
                  }
                  className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                          isAchievement
                            ? 'border-[#9275FF]/35 bg-[#9275FF]/15 text-[#9275FF]'
                            : 'border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]'
                        }`}
                      >
                        {isAchievement ? (
                          <Trophy className="h-3 w-3" />
                        ) : (
                          <BadgeCheck className="h-3 w-3" />
                        )}
                        <span>{item.kind}</span>
                      </span>

                      <span className="font-mono text-xs text-[#A0A9BA]/70">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F7FF]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A0A9BA]">
                      {item.issuer}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5B8CFF]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.detail ?? 'Verified Credential'}</span>
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
