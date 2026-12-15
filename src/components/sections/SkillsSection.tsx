import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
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

interface SkillsSectionProps {
  onOpenSkills: () => void;
}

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
    border: 'border-[#F2C968]/25 hover:border-[#F2C968]/60',
    badge: 'border-[#F2C968]/35 bg-[#D4A237]/15 text-[#F2C968]',
    glow: 'rgba(242, 201, 104, 0.18)',
    dot: 'bg-[#F2C968]',
  },
  cyan: {
    border: 'border-[#D4A237]/30 hover:border-[#F2C968]/60',
    badge: 'border-[#D4A237]/40 bg-[#D4A237]/15 text-[#FAF3E0]',
    glow: 'rgba(212, 162, 55, 0.18)',
    dot: 'bg-[#D4A237]',
  },
  purple: {
    border: 'border-[#FAF3E0]/20 hover:border-[#F2C968]/55',
    badge: 'border-[#FAF3E0]/25 bg-[#FAF3E0]/10 text-[#FAF3E0]',
    glow: 'rgba(250, 243, 224, 0.14)',
    dot: 'bg-[#FAF3E0]',
  },
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenSkills }) => {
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
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            indexNumber="02"
            eyebrow="Technical Skills"
            heading="My Technical Arsenal."
            description="Tools, languages, and analytical frameworks I use across data engineering, exploratory analysis, predictive modelling, and visual storytelling."
          />

          <div className="mb-14 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                selectedCategory === 'all'
                  ? 'border-[#F2C968] bg-[#D4A237]/20 text-[#FAF3E0]'
                  : 'border-white/10 bg-[#1E1A0F]/70 text-[#C4B99D] hover:text-[#FAF3E0]'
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
                    ? 'border-[#F2C968] bg-[#D4A237]/25 text-[#FAF3E0]'
                    : 'border-white/10 bg-[#1E1A0F]/70 text-[#C4B99D] hover:text-[#FAF3E0]'
                }`}
              >
                {cat.title}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenSkills}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C968]/55 bg-[#D4A237]/20 px-4 py-1.5 font-mono text-xs font-semibold text-[#FAF3E0] transition-all hover:border-[#FAF3E0] hover:bg-[#D4A237]/35"
            >
              <span>Open 3D Skills Lab</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#F2C968]" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel mb-10 rounded-2xl p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2C968]">
            <Cpu className="h-3.5 w-3.5" />
            <span>End-to-End Intelligence Workflow</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineStages.map((stage, i) => (
              <div
                key={stage}
                className="flex items-center gap-3 rounded-xl border border-[#F2C968]/15 bg-[#14120B]/75 px-3.5 py-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F2C968]/30 to-[#D4A237]/20 font-mono text-[11px] font-semibold text-[#F2C968]">
                  0{i + 1}
                </span>
                <span className="text-xs font-medium text-[#FAF3E0]/90">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const style = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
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
                        <h3 className="font-display text-lg font-semibold text-[#FAF3E0]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#C4B99D]">{category.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#C4B99D]">
                      {category.skills.length} items
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="group inline-flex items-center gap-2 rounded-xl border border-[#F2C968]/15 bg-[#14120B]/75 px-3.5 py-2 text-xs font-medium text-[#FAF3E0]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2C968]/50 hover:bg-[#1E1A0F]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${style.dot} opacity-80 transition-opacity group-hover:opacity-100`}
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
