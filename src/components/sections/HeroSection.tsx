import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Database,
  Download,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { NeuralDataCore } from '../three/NeuralDataCore';
import { MagneticButton } from '../ui/MagneticButton';

interface StripNode {
  code: string;
  label: string;
  sub: string;
  target: string;
  accent: string;
}

interface ArcDomainCard {
  id: string;
  tag: string;
  title: string;
  metric: string;
  target: string;
  icon: React.ElementType;
  tiltDeg: number;
  offsetY: number;
  gradient: string;
}

const LEFT_FILMSTRIP: StripNode[] = [
  {
    code: '01',
    label: 'DATA ANALYTICS',
    sub: 'EDA · SQL · ETL',
    target: 'skills',
    accent: '#00D9FF',
  },
  {
    code: '02',
    label: 'RESOLVE AI',
    sub: '~97% NLP Triage',
    target: 'projects',
    accent: '#FF2E4C',
  },
  {
    code: '03',
    label: 'E-WASTE ML',
    sub: '89%+ Random Forest',
    target: 'projects',
    accent: '#5B8CFF',
  },
  {
    code: '04',
    label: 'EXPERIENCE',
    sub: 'Codec · AICTE',
    target: 'experience',
    accent: '#00D9FF',
  },
  {
    code: '05',
    label: 'BIG DATA & BI',
    sub: 'Hadoop · Power BI',
    target: 'skills',
    accent: '#9275FF',
  },
];

const CURVED_ARC_CARDS: ArcDomainCard[] = [
  {
    id: 'python-sql',
    tag: 'CORE',
    title: 'Python & SQL',
    metric: 'Pandas · NumPy · MySQL',
    target: 'skills',
    icon: Terminal,
    tiltDeg: 18,
    offsetY: 22,
    gradient: 'from-[#FF2E4C]/30 via-[#101622]/90 to-[#080B12]',
  },
  {
    id: 'etl-apis',
    tag: 'INTERNSHIP',
    title: 'REST & ETL Streams',
    metric: 'Codec Technologies',
    target: 'experience',
    icon: Database,
    tiltDeg: 9,
    offsetY: 8,
    gradient: 'from-[#5B8CFF]/28 via-[#101622]/90 to-[#080B12]',
  },
  {
    id: 'resolveai-card',
    tag: 'PROJECT 01',
    title: 'ResolveAI Agentic LLM',
    metric: '~97% Accuracy · 8+ Classes',
    target: 'projects',
    icon: BrainCircuit,
    tiltDeg: 0,
    offsetY: 0,
    gradient: 'from-[#00D9FF]/28 via-[#101622]/95 to-[#FF2E4C]/18',
  },
  {
    id: 'ewaste-card',
    tag: 'PROJECT 02',
    title: 'E-Waste Sustainability',
    metric: '89%+ Random Forest',
    target: 'projects',
    icon: Layers,
    tiltDeg: -9,
    offsetY: 8,
    gradient: 'from-[#9275FF]/28 via-[#101622]/90 to-[#080B12]',
  },
  {
    id: 'bi-viz',
    tag: 'INSIGHTS',
    title: 'Tableau & Power BI',
    metric: 'Visual Storytelling',
    target: 'skills',
    icon: BarChart3,
    tiltDeg: -18,
    offsetY: 22,
    gradient: 'from-[#00D9FF]/24 via-[#101622]/90 to-[#080B12]',
  },
];

export const HeroSection: React.FC = () => {
  const [activeStrip, setActiveStrip] = useState<string>('02');
  const [hoveredArcCard, setHoveredArcCard] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const stageY = useTransform(scrollY, [0, 650], [0, 56]);
  const stageOpacity = useTransform(scrollY, [0, 580], [1, 0.3]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 100-cell matrix representing ~97% ResolveAI classification accuracy (inspired by reference dot-grid HUD)
  const matrixCells = Array.from({ length: 100 }, (_, i) => i < 97);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#07090F] pt-24 pb-12"
    >
      {/* Moodboard-Inspired Crimson + Obsidian + Electric Cyan Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Dramatic upper crimson-scarlet glow (Persona / Cyber-Editorial backdrop) */}
        <div className="absolute left-1/2 top-[-8%] h-[580px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FF2E4C]/34 via-[#B8132F]/22 to-transparent blur-[120px]" />
        {/* Side cyan & electric blue counter-rim lighting */}
        <div className="absolute -left-24 top-[22%] h-[420px] w-[420px] rounded-full bg-[#00D9FF]/14 blur-[130px]" />
        <div className="absolute -right-20 top-[18%] h-[460px] w-[460px] rounded-full bg-[#5B8CFF]/16 blur-[130px]" />
        {/* Diagonal editorial slash planes */}
        <div className="absolute left-[10%] top-0 h-[72%] w-[36%] -skew-x-12 bg-gradient-to-b from-[#FF2E4C]/[0.08] via-[#FF2E4C]/[0.02] to-transparent" />
        <div className="bg-architectural-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]" />
      </div>

      {/* 3D Neural Data Core */}
      <NeuralDataCore />

      {/* Bottom fade into #080B12 for seamless continuity into About Me */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080B12] via-[#080B12]/70 to-transparent"
      />

      {/* Top & Center Main Interactive Stage */}
      <motion.div
        style={{ y: stageY, opacity: stageOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-4 sm:px-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Tilted Angled Filmstrip Rail (Inspired by Top-Left Reference UI) */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-3 lg:flex lg:flex-col lg:gap-2.5"
          >
            <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF2E4C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2E4C]" />
              <span>Select Module</span>
            </div>

            <div className="flex flex-col gap-2.5 [transform:perspective(900px)_rotateY(8deg)]">
              {LEFT_FILMSTRIP.map((item) => {
                const isActive = activeStrip === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onMouseEnter={() => setActiveStrip(item.code)}
                    onClick={() => {
                      setActiveStrip(item.code);
                      scrollToSection(item.target);
                    }}
                    className={`group relative flex items-center justify-between overflow-hidden rounded-xl border px-4 py-3 text-left backdrop-blur-xl transition-all duration-300 ${
                      isActive
                        ? 'translate-x-2 border-[#00D9FF] bg-[#080B12]/90 shadow-[0_0_24px_rgba(0,217,255,0.26)]'
                        : 'border-white/10 bg-[#080B12]/70 hover:translate-x-1 hover:border-[#FF2E4C]/55'
                    }`}
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-1 transition-all"
                      style={{
                        backgroundColor: isActive ? '#00D9FF' : item.accent,
                        opacity: isActive ? 1 : 0.45,
                      }}
                    />
                    <div className="pl-2">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#A0A9BA]">
                        {item.code} //
                      </p>
                      <p className="font-display text-xs font-bold tracking-wider text-[#F5F7FF]">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#A0A9BA]">{item.sub}</p>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isActive
                          ? 'text-[#00D9FF] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#A0A9BA]/60 group-hover:text-[#F5F7FF]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* CENTER: Focal Hero Identity & Kinetic Headline */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FF2E4C]/45 bg-[#080B12]/80 px-4 py-1.5 backdrop-blur-xl"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF2E4C] shadow-[0_0_10px_#FF2E4C]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F7FF]">
                {PORTFOLIO_DATA.identity.heroRole}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 font-display text-sm font-bold uppercase tracking-[0.36em] text-[#00D9FF]"
            >
              {PORTFOLIO_DATA.identity.displayName}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#F5F7FF] sm:text-5xl xl:text-[3.55rem]"
            >
              I Turn{' '}
              <span className="bg-gradient-to-r from-[#FF2E4C] via-[#F5F7FF] to-[#00D9FF] bg-clip-text text-transparent">
                Complex Data
              </span>{' '}
              Into Meaningful Intelligence.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A0A9BA] sm:text-base lg:mx-0"
            >
              {PORTFOLIO_DATA.identity.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#00D9FF]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF2E4C]" />
              <span>&ldquo;{PORTFOLIO_DATA.identity.tagline}&rdquo;</span>
            </motion.div>

            {/* Clean Contrast Pill CTAs (echoing moodboard white pill + dark HUD pill) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F7FF] px-7 py-3.5 font-display text-sm font-bold text-[#080B12] shadow-[0_0_32px_rgba(245,247,255,0.22)] transition-all hover:bg-[#00D9FF] hover:shadow-[0_0_36px_rgba(0,217,255,0.45)]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PORTFOLIO_DATA.identity.resumePath}
                download={PORTFOLIO_DATA.identity.resumeFileName}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#FF2E4C]/50 bg-[#080B12]/80 px-7 py-3.5 font-display text-sm font-semibold text-[#F5F7FF] backdrop-blur-xl transition-all hover:border-[#00D9FF] hover:bg-[#101622]"
              >
                <Download className="h-4 w-4 text-[#FF2E4C] transition-colors group-hover:text-[#00D9FF]" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* RIGHT: Cyber-Telemetry HUD & 10x10 Accuracy Matrix (Inspired by Top-Right Reference UI) */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/15 bg-[#080B12]/85 p-5 shadow-[0_24px_64px_-18px_rgba(255,46,76,0.22)]">
              {/* Top slant accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FF2E4C] via-[#00D9FF] to-[#5B8CFF]"
              />

              {/* HUD Header */}
              <div className="flex items-start justify-between border-b border-white/10 pb-3.5">
                <div>
                  <p className="font-display text-base font-bold tracking-wider text-[#F5F7FF]">
                    MUSKAN.JAIN
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">
                    B.TECH AI &amp; ML · 2023–PRESENT
                  </p>
                </div>
                <span className="rounded-md border border-[#FF2E4C]/40 bg-[#FF2E4C]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FF2E4C]">
                  ACTIVE
                </span>
              </div>

              {/* Verified Project Metric Bars */}
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#F5F7FF]">ResolveAI Ticket Triage</span>
                    <span className="text-[#00D9FF]">~97%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '97%' }}
                      transition={{ duration: 1.1, delay: 0.45, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#FF2E4C] to-[#00D9FF]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#F5F7FF]">E-Waste Random Forest</span>
                    <span className="text-[#5B8CFF]">89%+</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '89%' }}
                      transition={{ duration: 1.1, delay: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#00D9FF]"
                    />
                  </div>
                </div>
              </div>

              {/* Dot-Grid Matrix Telemetry Card (Echoing the 85% blue dot-grid panel in moodboard) */}
              <div className="mt-5 grid grid-cols-12 items-center gap-4 rounded-2xl border border-white/10 bg-[#07090F] p-3.5">
                <div className="col-span-5">
                  <div className="grid grid-cols-10 gap-1">
                    {matrixCells.map((lit, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 w-1.5 rounded-[1px] ${
                          lit ? 'bg-[#5B8CFF]' : 'bg-white/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="col-span-7 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A9BA]">
                    NLP Classification
                  </p>
                  <p className="font-display text-2xl font-bold text-[#F5F7FF]">
                    ~97%{' '}
                    <span className="font-mono text-xs font-normal text-[#00D9FF]">
                      / 8+ classes
                    </span>
                  </p>
                  <p className="text-[11px] leading-snug text-[#A0A9BA]">
                    TF-IDF + optimised DB indexing
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* BOTTOM STAGE: 3D Perspective Curved Showcase Arc (Inspired by Lower Panels of Moodboard) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.4 }}
        className="relative z-10 mx-auto mt-12 w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A9BA]">
            Interactive Domain Panorama
          </span>
          <span className="font-mono text-[11px] text-[#00D9FF]">
            Click any card to explore
          </span>
        </div>

        {/* 3D Curved Panorama on Desktop, Clean Horizontal Cards on Mobile */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end lg:gap-3 lg:[perspective:1400px]">
          {CURVED_ARC_CARDS.map((card) => {
            const Icon = card.icon;
            const isHovered = hoveredArcCard === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onMouseEnter={() => setHoveredArcCard(card.id)}
                onMouseLeave={() => setHoveredArcCard(null)}
                onClick={() => scrollToSection(card.target)}
                style={{
                  transform: isHovered
                    ? 'translateY(-4px) rotateY(0deg) scale(1.03)'
                    : `translateY(${card.offsetY}px) rotateY(${card.tiltDeg}deg)`,
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br ${card.gradient} p-4 text-left backdrop-blur-xl transition-all duration-300 hover:border-[#00D9FF]/60 hover:shadow-[0_18px_40px_-14px_rgba(0,217,255,0.28)] max-lg:!transform-none`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00D9FF]">
                    {card.tag}
                  </span>
                  <Icon className="h-4 w-4 text-[#F5F7FF]/80 transition-colors group-hover:text-[#00D9FF]" />
                </div>

                <h2 className="mt-3 font-display text-sm font-semibold text-[#F5F7FF]">
                  {card.title}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-[#A0A9BA]">
                  {card.metric}
                </p>
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
