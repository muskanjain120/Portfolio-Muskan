import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Compass, Database, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export const AboutSection: React.FC = () => {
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="01"
          eyebrow="About Me"
          heading="Beyond The Numbers, Into The Intelligence."
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Framed Portrait with Floating Data Elements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <TiltCard
              maxTilt={5}
              glowColor="rgba(0, 217, 255, 0.16)"
              className="glass-panel rounded-3xl p-4 sm:p-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101622]">
                <img
                  src={PORTFOLIO_DATA.identity.portraitPath}
                  alt="Muskan Jain — Aspiring Data Analyst and AI/ML Student"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Subtle cinematic dark vignette blending photo into dark UI */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-[#5B8CFF]/10"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-[#080B12]/80 p-3.5 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#F5F7FF]">
                      {PORTFOLIO_DATA.identity.name}
                    </span>
                    <span className="rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#00D9FF]">
                      {PORTFOLIO_DATA.identity.degreeYears}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A0A9BA]">
                    {PORTFOLIO_DATA.identity.degreeSummary} ·{' '}
                    {PORTFOLIO_DATA.identity.university}
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Floating Ambient Node Badge */}
            <div className="glass-panel animate-float-slow absolute -right-3 -top-4 hidden rounded-2xl px-4 py-2.5 sm:block">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#5B8CFF]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A9BA]">
                    Specialisation
                  </p>
                  <p className="font-display text-xs font-semibold text-[#F5F7FF]">
                    AI &amp; Machine Learning
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Typography & Minimal Glass Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <p className="font-display text-xl leading-relaxed text-[#F5F7FF] sm:text-2xl">
                {PORTFOLIO_DATA.identity.professionalSummary}
              </p>
              <p className="text-base leading-relaxed text-[#A0A9BA]">
                {PORTFOLIO_DATA.identity.resumeDetailNote}
              </p>
            </div>

            {/* Academic Anchor Strip */}
            <div className="grid gap-3 rounded-2xl border border-white/[0.08] bg-[#101622]/55 p-5 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5B8CFF]">
                  Degree
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F7FF]">
                  B.Tech in AI &amp; ML
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">
                  Institution
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F7FF]">
                  Teerthanker Mahaveer University
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9275FF]">
                  Timeline
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F7FF]">
                  2023 – Present
                </p>
              </div>
            </div>

            {/* 3 Minimal Focus Pillars */}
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
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#5B8CFF]/30 bg-[#5B8CFF]/10 text-[#00D9FF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[#F5F7FF]">
                      {pillar.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A0A9BA]">
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
