import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BrainCircuit, Compass, Database, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

interface AboutSectionProps {
  onOpenAbout: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenAbout }) => {
  const focusPillars = [
    {
      icon: Database,
      label: 'Data Analytics & ETL',
      text: 'Transforming raw multi-feature datasets into clean, queryable intelligence.',
    },
    {
      icon: BrainCircuit,
      label: 'Machine Learning & AI',
      text: 'Building predictive classifiers and NLP pipelines grounded in rigorous EDA.',
    },
    {
      icon: Compass,
      label: 'Aspiring Data Analyst',
      text: 'Communicating patterns clearly with Python, SQL, Tableau, and Power BI.',
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="01"
          eyebrow="About Me"
          heading="Beyond The Numbers, Into The Intelligence."
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <TiltCard
              maxTilt={5}
              glowColor="rgba(212, 162, 55, 0.2)"
              className="glass-panel rounded-3xl p-4 sm:p-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#F2C968]/20 bg-[#1E1A0F]">
                <img
                  src={PORTFOLIO_DATA.identity.portraitPath}
                  alt="Muskan Jain — Aspiring Data Analyst and AI/ML Student"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14120B] via-transparent to-[#D4A237]/10"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#F2C968]/25 bg-[#14120B]/85 p-3.5 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#FAF3E0]">
                      {PORTFOLIO_DATA.identity.name}
                    </span>
                    <span className="rounded-full border border-[#F2C968]/35 bg-[#D4A237]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#F2C968]">
                      {PORTFOLIO_DATA.identity.degreeYears}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#C4B99D]">
                    {PORTFOLIO_DATA.identity.degreeSummary} ·{' '}
                    {PORTFOLIO_DATA.identity.university}
                  </p>
                </div>
              </div>
            </TiltCard>

            <div className="glass-panel animate-float-slow absolute -right-3 -top-4 hidden rounded-2xl px-4 py-2.5 sm:block">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#F2C968]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#C4B99D]">
                    Specialisation
                  </p>
                  <p className="font-display text-xs font-semibold text-[#FAF3E0]">
                    AI &amp; Machine Learning
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <p className="font-display text-xl leading-relaxed text-[#FAF3E0] sm:text-2xl">
                {PORTFOLIO_DATA.identity.professionalSummary}
              </p>
              <p className="text-base leading-relaxed text-[#C4B99D]">
                {PORTFOLIO_DATA.identity.resumeDetailNote}
              </p>
            </div>

            <div className="grid gap-3 rounded-2xl border border-[#F2C968]/20 bg-[#1E1A0F]/65 p-5 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2C968]">
                  Degree
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#FAF3E0]">
                  B.Tech in AI &amp; ML
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A237]">
                  Institution
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#FAF3E0]">
                  Teerthanker Mahaveer University
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FAF3E0]/80">
                  Timeline
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#FAF3E0]">
                  2023 – Present
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {focusPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 * idx, duration: 0.5 }}
                    className="glass-panel glass-panel-hover rounded-2xl p-4"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#F2C968]/35 bg-[#D4A237]/15 text-[#F2C968]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[#FAF3E0]">
                      {pillar.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C4B99D]">
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex items-center gap-2 rounded-full border border-[#F2C968]/50 bg-[#D4A237]/15 px-6 py-3 font-display text-xs font-semibold text-[#FAF3E0] transition-all hover:border-[#FAF3E0] hover:bg-[#D4A237]/30"
              >
                <span>Open Editorial About Dossier</span>
                <ArrowUpRight className="h-4 w-4 text-[#F2C968]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
