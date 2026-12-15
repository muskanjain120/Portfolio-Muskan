import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Lightbulb,
  MessageSquareText,
  Presentation,
  Users,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

const SOFT_SKILL_ICONS: Record<string, React.ElementType> = {
  'analytical-thinking': Compass,
  'problem-solving': Lightbulb,
  'data-storytelling': MessageSquareText,
  'team-collaboration': Users,
  'presentation-skills': Presentation,
};

export const SoftSkillsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(
    PORTFOLIO_DATA.softSkills[0].id
  );
  const activeSkill =
    PORTFOLIO_DATA.softSkills.find((s) => s.id === activeId) ??
    PORTFOLIO_DATA.softSkills[0];

  return (
    <section id="soft-skills" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="07"
          eyebrow="Human Capabilities"
          heading="Analytical Rigour Meets Clear Communication."
          description="Technical outputs only matter when people can understand and act on them. Select any capability node to inspect how it shapes my workflow."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
            {PORTFOLIO_DATA.softSkills.map((skill, idx) => {
              const Icon = SOFT_SKILL_ICONS[skill.id] || Compass;
              const isSelected = skill.id === activeId;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveId(skill.id)}
                  onMouseEnter={() => setActiveId(skill.id)}
                  className={`group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#F2C968]/65 bg-gradient-to-r from-[#D4A237]/22 via-[#1E1A0F] to-[#1E1A0F] shadow-[0_0_28px_rgba(212,162,55,0.16)]'
                      : 'border-[#F2C968]/15 bg-[#1E1A0F]/45 hover:border-[#F2C968]/35 hover:bg-[#1E1A0F]/80'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#F2C968]/55 bg-[#D4A237]/20 text-[#F2C968]'
                          : 'border-white/10 bg-[#14120B] text-[#C4B99D] group-hover:text-[#FAF3E0]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4B99D]">
                        Capability 0{idx + 1}
                      </span>
                      <p className="font-display text-base font-semibold text-[#FAF3E0]">
                        {skill.title}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      isSelected
                        ? 'scale-110 bg-[#F2C968] shadow-[0_0_12px_#F2C968]'
                        : 'bg-white/15 group-hover:bg-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeSkill.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#D4A237]/18 blur-3xl"
            />

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F2C968]/40 bg-[#D4A237]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F2C968]">
                Active Focus
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#FAF3E0] sm:text-3xl">
                {activeSkill.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#C4B99D]">
                {activeSkill.summary}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#F2C968]/25 bg-[#14120B]/80 p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2C968]">
                In Practice
              </span>
              <p className="mt-1.5 font-display text-sm font-medium text-[#FAF3E0]">
                {activeSkill.impact}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
