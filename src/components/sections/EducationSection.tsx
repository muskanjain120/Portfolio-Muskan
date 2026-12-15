import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="05"
          eyebrow="Education"
          heading="My Academic Journey."
          description="Building strong theoretical foundations in Artificial Intelligence, Machine Learning, Deep Learning, and quantitative science."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {PORTFOLIO_DATA.education.map((edu, idx) => {
            const isCurrent = Boolean(edu.current);
            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-9 ${
                  isCurrent ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                {/* Accent top border glow */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#5B8CFF] via-[#00D9FF] to-[#9275FF]'
                      : 'bg-gradient-to-r from-[#9275FF]/60 to-transparent'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                      isCurrent
                        ? 'border-[#00D9FF]/35 bg-[#00D9FF]/10 text-[#00D9FF]'
                        : 'border-white/15 bg-white/[0.04] text-[#A0A9BA]'
                    }`}
                  >
                    {isCurrent ? (
                      <>
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D9FF]" />
                        <span>Currently Pursuing</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-3 w-3" />
                        <span>Completed</span>
                      </>
                    )}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A0A9BA]">
                    <Calendar className="h-3.5 w-3.5 text-[#5B8CFF]" />
                    {edu.period}
                  </span>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#5B8CFF]/30 bg-[#5B8CFF]/10 text-[#5B8CFF]">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#F5F7FF] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 font-display text-base font-medium text-[#00D9FF]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A0A9BA]">
                      <MapPin className="h-3.5 w-3.5 text-[#9275FF]" />
                      {edu.location}
                    </p>
                  </div>
                </div>

                <p className="mt-6 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-[#A0A9BA]">
                  {edu.focus}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
