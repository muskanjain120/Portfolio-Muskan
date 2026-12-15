import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Leaf,
  Sparkles,
  Trees,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';

const ResolveAIPipelinePreview: React.FC = () => {
  const nodes = [
    { icon: FileText, label: 'Unstructured Ticket', sub: 'Raw customer query' },
    { icon: Cpu, label: 'NLP & TF-IDF', sub: 'Tokenisation & vectors' },
    { icon: Database, label: 'Indexed Retrieval', sub: 'Low-latency DB lookup' },
    { icon: Sparkles, label: '8+ Support Classes', sub: '~97% Accuracy' },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#5B8CFF]/25 bg-[#080B12]/90 p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#5B8CFF]/20 blur-3xl"
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D9FF]">
          Architecture Schematic
        </span>
        <span className="rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#00D9FF]">
          Agentic LLM
        </span>
      </div>

      <div className="my-6 grid gap-3 sm:grid-cols-2">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              initial={{ opacity: 0.7, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="relative rounded-xl border border-white/[0.08] bg-[#101622]/85 p-3.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B8CFF]/15 text-[#5B8CFF]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-[#F5F7FF]">
                    {node.label}
                  </p>
                  <p className="font-mono text-[10px] text-[#A0A9BA]">
                    {node.sub}
                  </p>
                </div>
              </div>
              {index < nodes.length - 1 && (
                <ArrowRight className="absolute right-2.5 top-3.5 hidden h-3 w-3 text-[#00D9FF]/50 sm:block" />
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] text-[#A0A9BA]">
        <span>Pipeline: Tokenise → Index → Route</span>
        <span className="text-[#00D9FF]">~97% Accuracy</span>
      </div>
    </div>
  );
};

const EWastePipelinePreview: React.FC = () => {
  const steps = [
    {
      stage: '01',
      title: 'Environmental EDA & Cleansing',
      meta: 'Pandas · NumPy multi-feature audit',
      icon: Database,
    },
    {
      stage: '02',
      title: 'Domain Feature Engineering',
      meta: 'Signal extraction & normalisation',
      icon: GitBranch,
    },
    {
      stage: '03',
      title: 'Random Forest Classifier',
      meta: '89%+ predictive accuracy',
      icon: Trees,
    },
    {
      stage: '04',
      title: 'Sustainability Visualisation',
      meta: 'Matplotlib & Seaborn stakeholder plots',
      icon: Leaf,
    },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#9275FF]/25 bg-[#080B12]/90 p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#9275FF]/20 blur-3xl"
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9275FF]">
          ML Modeling Flow
        </span>
        <span className="rounded-full border border-[#9275FF]/30 bg-[#9275FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#9275FF]">
          Random Forest
        </span>
      </div>

      <div className="my-5 space-y-2.5">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.stage}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#101622]/80 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-semibold text-[#00D9FF]">
                  {step.stage}
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-[#F5F7FF]">
                    {step.title}
                  </p>
                  <p className="text-[11px] text-[#A0A9BA]">{step.meta}</p>
                </div>
              </div>
              <Icon className="h-4 w-4 shrink-0 text-[#9275FF]" />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] text-[#A0A9BA]">
        <span>Sustainability Analytics</span>
        <span className="text-[#00D9FF]">89%+ Accuracy</span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [resolveAI, eWaste] = PORTFOLIO_DATA.projects;

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="04"
          eyebrow="Featured Projects"
          heading="Things I've Built With Intelligence."
          description="Applied NLP and environmental machine learning projects engineered from raw datasets through evaluation and clear visual reporting."
        />

        <div className="space-y-10">
          {/* Project 1: Architectural Split Spotlight (Preview Left, Narrative Right) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            <TiltCard
              maxTilt={3.5}
              glowColor="rgba(91, 140, 255, 0.16)"
              className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid items-stretch gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <ResolveAIPipelinePreview />
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-3 py-1 font-mono text-xs font-medium text-[#00D9FF]">
                        {resolveAI.metricBadge}
                      </span>
                      <span className="font-mono text-xs text-[#A0A9BA]">
                        {resolveAI.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
                      {resolveAI.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#5B8CFF]">
                      {resolveAI.subtitle}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#A0A9BA]">
                      {resolveAI.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {resolveAI.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F7FF]/90"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <div className="flex flex-wrap gap-2">
                      {resolveAI.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#080B12]/70 px-2.5 py-1 font-mono text-[11px] text-[#A0A9BA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <MagneticButton
                      href={resolveAI.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[#5B8CFF]/45 bg-[#5B8CFF]/15 px-5 py-2.5 font-display text-xs font-semibold text-[#F5F7FF] transition-all hover:border-[#00D9FF] hover:bg-[#5B8CFF]/25"
                    >
                      <Github className="h-4 w-4 text-[#00D9FF]" />
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Project 2: Reversed Case-Study Composition (Narrative Left, Preview Right) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <TiltCard
              maxTilt={3.5}
              glowColor="rgba(146, 117, 255, 0.16)"
              className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid items-stretch gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-[#9275FF]/35 bg-[#9275FF]/15 px-3 py-1 font-mono text-xs font-medium text-[#9275FF]">
                        {eWaste.metricBadge}
                      </span>
                      <span className="font-mono text-xs text-[#A0A9BA]">
                        {eWaste.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl">
                      {eWaste.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                      {eWaste.subtitle}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#A0A9BA]">
                      {eWaste.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {eWaste.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F7FF]/90"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9275FF]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <div className="flex flex-wrap gap-2">
                      {eWaste.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#080B12]/70 px-2.5 py-1 font-mono text-[11px] text-[#A0A9BA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <MagneticButton
                      href={eWaste.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[#9275FF]/45 bg-[#9275FF]/15 px-5 py-2.5 font-display text-xs font-semibold text-[#F5F7FF] transition-all hover:border-[#00D9FF] hover:bg-[#9275FF]/25"
                    >
                      <Github className="h-4 w-4 text-[#00D9FF]" />
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <EWastePipelinePreview />
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
