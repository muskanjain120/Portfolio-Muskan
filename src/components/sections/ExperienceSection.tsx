import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="03"
          eyebrow="Professional Experience"
          heading="Where I've Applied My Knowledge."
          description="Hands-on industry internships bridging full-stack data ingestion pipelines and multi-feature exploratory machine learning."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-[#F2C968]/15 md:left-8"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-gradient-to-b from-[#FAF3E0] via-[#F2C968] to-[#D4A237] shadow-[0_0_14px_rgba(242,201,104,0.55)] md:left-8"
          />

          <div className="space-y-10">
            {PORTFOLIO_DATA.experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-12 md:pl-20"
              >
                <div className="absolute left-[7px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#F2C968] bg-[#14120B] shadow-[0_0_16px_rgba(242,201,104,0.55)] md:left-[23px]">
                  <span className="h-2 w-2 rounded-full bg-[#F2C968]" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#F2C968]/15 pb-6 md:flex-row md:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#F2C968]/35 bg-[#D4A237]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F2C968]">
                        <Briefcase className="h-3 w-3" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#FAF3E0]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3 font-mono text-xs text-[#C4B99D] md:flex-col md:items-end">
                      <span className="inline-flex items-center gap-1.5 text-[#FAF3E0]/90">
                        <Calendar className="h-3.5 w-3.5 text-[#F2C968]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#D4A237]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#C4B99D]">
                    {exp.description}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {exp.highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 rounded-xl border border-[#F2C968]/15 bg-[#14120B]/70 px-3.5 py-2.5 text-xs text-[#FAF3E0]/90"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F2C968]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#F2C968]/20 bg-[#1E1A0F] px-2.5 py-1 font-mono text-[11px] text-[#C4B99D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
