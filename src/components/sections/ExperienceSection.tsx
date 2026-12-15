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
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="03"
          eyebrow="Professional Experience"
          heading="Where I've Applied My Knowledge."
          description="Hands-on industry internships bridging full-stack data ingestion pipelines and multi-feature exploratory machine learning."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Background Static Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-white/[0.08] md:left-8"
          />

          {/* Scroll-Animated Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-gradient-to-b from-[#5B8CFF] via-[#00D9FF] to-[#9275FF] shadow-[0_0_14px_rgba(0,217,255,0.6)] md:left-8"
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
                {/* Glowing Node Marker */}
                <div className="absolute left-[7px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#00D9FF] bg-[#080B12] shadow-[0_0_16px_rgba(0,217,255,0.55)] md:left-[23px]">
                  <span className="h-2 w-2 rounded-full bg-[#00D9FF]" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#5B8CFF]/30 bg-[#5B8CFF]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#5B8CFF]">
                        <Briefcase className="h-3 w-3" />
                        <span>{exp.company}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FF]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3 font-mono text-xs text-[#A0A9BA] md:flex-col md:items-end">
                      <span className="inline-flex items-center gap-1.5 text-[#F5F7FF]/90">
                        <Calendar className="h-3.5 w-3.5 text-[#00D9FF]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#9275FF]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#A0A9BA]">
                    {exp.description}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {exp.highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#080B12]/65 px-3.5 py-2.5 text-xs text-[#F5F7FF]/90"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-[#101622] px-2.5 py-1 font-mono text-[11px] text-[#A0A9BA]"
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
