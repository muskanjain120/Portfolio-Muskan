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
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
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
                  glowColor="rgba(242, 201, 104, 0.18)"
                  className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                          isAchievement
                            ? 'border-[#FAF3E0]/35 bg-[#FAF3E0]/12 text-[#FAF3E0]'
                            : 'border-[#F2C968]/35 bg-[#D4A237]/15 text-[#F2C968]'
                        }`}
                      >
                        {isAchievement ? (
                          <Trophy className="h-3 w-3" />
                        ) : (
                          <BadgeCheck className="h-3 w-3" />
                        )}
                        <span>{item.kind}</span>
                      </span>

                      <span className="font-mono text-xs text-[#C4B99D]/75">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#FAF3E0]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#C4B99D]">
                      {item.issuer}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F2C968]/15 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F2C968]">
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
