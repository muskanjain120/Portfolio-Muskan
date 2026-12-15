import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  programming: Code2,
  'data-analysis': Database,
  'big-data': Layers,
  visualization: BarChart3,
  'machine-learning': Brain,
  tools: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { border: string; badge: string; glow: string; dot: string }
> = {
  blue: {
    border: 'border-[#5B8CFF]/25 hover:border-[#5B8CFF]/55',
    badge: 'border-[#5B8CFF]/30 bg-[#5B8CFF]/10 text-[#5B8CFF]',
    glow: 'rgba(91, 140, 255, 0.16)',
    dot: 'bg-[#5B8CFF]',
  },
  cyan: {
    border: 'border-[#00D9FF]/25 hover:border-[#00D9FF]/55',
    badge: 'border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]',
    glow: 'rgba(0, 217, 255, 0.15)',
    dot: 'bg-[#00D9FF]',
  },
  purple: {
    border: 'border-[#9275FF]/25 hover:border-[#9275FF]/55',
    badge: 'border-[#9275FF]/30 bg-[#9275FF]/10 text-[#9275FF]',
    glow: 'rgba(146, 117, 255, 0.16)',
    dot: 'bg-[#9275FF]',
  },
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((c) => c.id === selectedCategory);

  const pipelineStages = [
    'Ingest (SQL / REST / HDFS)',
    'Cleanse & Transform (Python / Pandas / ETL)',
    'Model & Classify (Scikit-learn / NLP)',
    'Communicate (Tableau / Power BI)',
  ];

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            indexNumber="02"
            eyebrow="Technical Skills"
            heading="My Technical Arsenal."
            description="Tools, languages, and analytical frameworks I use across data engineering, exploratory analysis, predictive modelling, and visual storytelling."
          />

          {/* Interactive Category Filter */}
          <div className="mb-14 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                selectedCategory === 'all'
                  ? 'border-[#00D9FF] bg-[#00D9FF]/15 text-[#F5F7FF]'
                  : 'border-white/10 bg-[#101622]/60 text-[#A0A9BA] hover:text-[#F5F7FF]'
              }`}
            >
              All ({PORTFOLIO_DATA.skillCategories.length})
            </button>
            {PORTFOLIO_DATA.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  selectedCategory === cat.id
                    ? 'border-[#5B8CFF] bg-[#5B8CFF]/20 text-[#F5F7FF]'
                    : 'border-white/10 bg-[#101622]/60 text-[#A0A9BA] hover:text-[#F5F7FF]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Meaningful End-to-End Analytics Flow Bar (No fake percentages) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel mb-10 rounded-2xl p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
            <Cpu className="h-3.5 w-3.5" />
            <span>End-to-End Intelligence Workflow</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineStages.map((stage, i) => (
              <div
                key={stage}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#080B12]/70 px-3.5 py-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5B8CFF]/30 to-[#00D9FF]/20 font-mono text-[11px] font-semibold text-[#00D9FF]">
                  0{i + 1}
                </span>
                <span className="text-xs font-medium text-[#F5F7FF]/90">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bento Skill Category Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const style = ACCENT_STYLES[category.accent];
            const isWide =
              selectedCategory === 'all' &&
              (category.id === 'data-analysis' || category.id === 'big-data');

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={isWide && visibleCategories.length > 3 ? 'xl:col-span-1' : ''}
              >
                <TiltCard
                  maxTilt={4.5}
                  glowColor={style.glow}
                  className={`glass-panel h-full rounded-3xl border p-6 transition-colors duration-300 ${style.border}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${style.badge}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#A0A9BA]">{category.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#A0A9BA]">
                      {category.skills.length} items
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#080B12]/75 px-3.5 py-2 text-xs font-medium text-[#F5F7FF]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#101622]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${style.dot} opacity-75 transition-opacity group-hover:opacity-100`}
                        />
                        <span>{skill}</span>
                      </span>
                    ))}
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
