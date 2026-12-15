import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { NeuralDataCore } from '../three/NeuralDataCore';
import { MagneticButton } from '../ui/MagneticButton';

export const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, 70]);
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0.25]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080B12] pt-24 pb-16"
    >
      {/* Cinematic Gradient Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-16 h-[520px] w-[520px] rounded-full bg-[#5B8CFF]/15 blur-[130px]" />
        <div className="absolute right-[-10%] top-[12%] h-[560px] w-[560px] rounded-full bg-[#00D9FF]/12 blur-[140px]" />
        <div className="absolute bottom-[-12%] left-[35%] h-[420px] w-[420px] rounded-full bg-[#9275FF]/12 blur-[130px]" />
        <div className="bg-architectural-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      </div>

      {/* Interactive 3D Neural Data Core */}
      <NeuralDataCore />

      {/* Subtle readability gradient overlay on the left for text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080B12] via-[#080B12]/72 to-transparent lg:via-[#080B12]/55"
      />

      {/* Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Status Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#5B8CFF]/30 bg-[#101622]/75 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#00D9FF]">
                {PORTFOLIO_DATA.identity.heroRole}
              </span>
            </motion.div>

            {/* Name Display */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-sm font-semibold uppercase tracking-[0.34em] text-[#A0A9BA] sm:text-base"
            >
              {PORTFOLIO_DATA.identity.displayName}
            </motion.p>

            {/* Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F5F7FF] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
            >
              I Turn{' '}
              <span className="text-gradient-brand">Complex Data</span>{' '}
              Into Meaningful Intelligence.
            </motion.h1>

            {/* Tagline & Intro */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A9BA] sm:text-lg"
            >
              {PORTFOLIO_DATA.identity.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#9275FF] sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>&ldquo;{PORTFOLIO_DATA.identity.tagline}&rdquo;</span>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#5B8CFF] via-[#3A9FFF] to-[#00D9FF] px-7 py-3.5 font-display text-sm font-semibold text-[#080B12] shadow-[0_0_32px_rgba(91,140,255,0.35)] transition-all hover:shadow-[0_0_44px_rgba(0,217,255,0.5)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PORTFOLIO_DATA.identity.resumePath}
                download={PORTFOLIO_DATA.identity.resumeFileName}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101622]/75 px-7 py-3.5 font-display text-sm font-semibold text-[#F5F7FF] backdrop-blur-xl transition-all hover:border-[#00D9FF]/60 hover:bg-[#101622]"
              >
                <Download className="h-4 w-4 text-[#00D9FF] transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Core Stack Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#A0A9BA]"
            >
              <span className="inline-flex items-center gap-1.5 text-[#5B8CFF]">
                <Terminal className="h-3.5 w-3.5" />
                CORE STACK:
              </span>
              {['Python', 'SQL', 'Hadoop', 'Tableau', 'Power BI', 'Scikit-learn'].map(
                (tech) => (
                  <span key={tech} className="text-[#F5F7FF]/85">
                    {tech}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Floating Glassmorphism Telemetry Cards (Right side framing 3D Core) */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-center lg:gap-4">
            {PORTFOLIO_DATA.heroTelemetry.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.35 + idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  marginRight: idx === 1 ? '2.25rem' : '0rem',
                }}
                className="glass-panel glass-panel-hover animate-float-slow w-72 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A9BA]">
                    {item.label}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
                </div>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F5F7FF]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-[#A0A9BA]">{item.subtext}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A0A9BA] transition-colors hover:text-[#00D9FF] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
          Scroll
        </span>
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-[#00D9FF]"
          />
        </span>
      </motion.button>
    </section>
  );
};
