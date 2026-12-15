import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { NeuralDataCore } from '../three/NeuralDataCore';
import { MagneticButton } from '../ui/MagneticButton';

interface ShowcaseCard {
  id: string;
  badge: string;
  title: string;
  metric: string;
  summary: string;
  target: string;
  bgClass: string;
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'eda',
    badge: 'EDUNET · AICTE',
    title: 'Environmental EDA',
    metric: 'Jun – Jul 2025',
    summary: 'Multi-feature cleansing, missing-value handling & feature engineering.',
    target: 'experience',
    bgClass: 'from-[#2F3E37] via-[#1C2722] to-[#121611]',
  },
  {
    id: 'codec',
    badge: 'CODEC TECH',
    title: 'REST & ETL Streams',
    metric: 'Jul – Oct 2025',
    summary: 'Real-time user interaction ETL pipelines and API interoperability.',
    target: 'experience',
    bgClass: 'from-[#3D2E42] via-[#241B29] to-[#141117]',
  },
  {
    id: 'resolve-ai',
    badge: 'FEATURED · 2024',
    title: 'ResolveAI Agentic LLM',
    metric: '~97% Accuracy',
    summary: 'Tokenisation, TF-IDF & indexed retrieval across 8+ ticket classes.',
    target: 'projects',
    bgClass: 'from-[#8D6820] via-[#4D3A13] to-[#231B0A]',
  },
  {
    id: 'ewaste',
    badge: 'ML MODEL · 2024',
    title: 'E-Waste Classifier',
    metric: '89%+ Accuracy',
    summary: 'Random Forest sustainability analytics with Matplotlib & Seaborn.',
    target: 'projects',
    bgClass: 'from-[#1C494E] via-[#122D32] to-[#0D1A1C]',
  },
  {
    id: 'bi-bigdata',
    badge: 'STACK · BI',
    title: 'Hadoop & Power BI',
    metric: 'HDFS · Hive · Tableau',
    summary: 'Big Data ecosystems paired with executive BI visual storytelling.',
    target: 'skills',
    bgClass: 'from-[#424D2A] via-[#272F19] to-[#14170D]',
  },
];

const TOOL_DOCK = [
  { label: 'Python', short: 'Py', bg: 'from-[#3776AB] to-[#FFD43B]', text: 'text-[#0E131A]' },
  { label: 'SQL / MySQL', short: 'SQL', bg: 'from-[#00758F] to-[#4ECDC4]', text: 'text-white' },
  { label: 'Pandas', short: 'Pd', bg: 'from-[#150458] to-[#E70488]', text: 'text-white' },
  { label: 'Scikit-learn', short: 'ML', bg: 'from-[#F7931E] to-[#3499CD]', text: 'text-white' },
  { label: 'Power BI', short: 'BI', bg: 'from-[#F2C811] to-[#C88A00]', text: 'text-[#14120B]' },
  { label: 'Tableau', short: 'Tb', bg: 'from-[#1F4E79] to-[#E97627]', text: 'text-white' },
];

const PixelGhostBadge: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 16 16"
    className={`h-11 w-11 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] ${
      flip ? '-scale-x-100' : ''
    }`}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Little wizard/data hat */}
    <rect x="6" y="1" width="4" height="1" fill="#1E1A0F" />
    <rect x="5" y="2" width="6" height="2" fill="#2A2416" />
    <rect x="3" y="4" width="10" height="1" fill="#D4A237" />
    {/* Pixel sprite body */}
    <rect x="4" y="5" width="8" height="7" fill="#FAF3E0" />
    <rect x="3" y="6" width="1" height="5" fill="#FAF3E0" />
    <rect x="12" y="6" width="1" height="5" fill="#FAF3E0" />
    <rect x="4" y="12" width="2" height="2" fill="#FAF3E0" />
    <rect x="7" y="12" width="2" height="1" fill="#FAF3E0" />
    <rect x="10" y="12" width="2" height="2" fill="#FAF3E0" />
    {/* Eyes */}
    <rect x="5" y="7" width="2" height="2" fill="#14120B" />
    <rect x="9" y="7" width="2" height="2" fill="#14120B" />
  </svg>
);

interface HeroSectionProps {
  onOpenAbout: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAbout }) => {
  const [activeCardIndex, setActiveCardIndex] = useState<number>(2);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrev = () => {
    setActiveCardIndex((prev) =>
      prev === 0 ? SHOWCASE_CARDS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveCardIndex((prev) =>
      prev === SHOWCASE_CARDS.length - 1 ? 0 : prev + 1
    );
  };

  const highlights = [
    'Full Stack Development Intern — Codec Technologies (Jul 2025 – Oct 2025)',
    'AI & Machine Learning Intern — Edunet Foundation – AICTE (Jun 2025 – Jul 2025)',
    'ResolveAI – Agentic LLM Customer Support System (~97% Accuracy · 8+ Classes)',
    'E-Waste Classification – ML Sustainability Model (89%+ Predictive Accuracy)',
    'B.Tech – AI, Machine Learning & Deep Learning, TMU (Aug 2023 – Present)',
    'Generative AI (Infosys Springboard) · Big Data for Beginners (IBM)',
    'Mock Offer Letter – TMU Placement Drive (₹4 LPA) · Internal Hackathon – TMU',
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#14120B] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Warm Golden Sunlight & Botanical Shadow Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-sunlight-shadows absolute inset-0 opacity-95" />
        <div className="absolute left-1/2 top-0 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-[#D4A237]/20 blur-[120px]" />
        <div className="bg-architectural-grid absolute inset-0 opacity-35" />
      </div>

      {/* Subtle Golden Ambient 3D Particles */}
      <NeuralDataCore />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10">
        {/* ==================== 1 & 2. EDITORIAL PORTFOLIO + PORTRAIT HERO POSTER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full overflow-hidden rounded-[2rem] border border-[#F2C968]/45 bg-gradient-to-br from-[#C89328] via-[#AD7818] to-[#7D530B] shadow-[0_32px_80px_-18px_rgba(0,0,0,0.9)]"
        >
          {/* Subtle sunlight/editorial vignette inside the poster */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(250,243,224,0.18),transparent_52%),linear-gradient(180deg,rgba(20,18,11,0.06)_0%,rgba(20,18,11,0.34)_100%)]"
          />

          {/* Top Bar Accent Strip */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-5 sm:px-12 sm:pt-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FAF3E0] shadow-[0_0_8px_rgba(250,243,224,0.7)]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF3E0]/90 sm:text-xs">
                AI &amp; ML Edition · 2025
              </span>
            </div>

            <div className="hidden items-center gap-6 font-sans text-xs font-semibold text-[#1E1607] sm:flex md:text-sm">
              <button
                type="button"
                onClick={onOpenAbout}
                className="transition-opacity hover:opacity-65"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="transition-opacity hover:opacity-65"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('experience')}
                className="transition-opacity hover:opacity-65"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="transition-opacity hover:opacity-65"
              >
                Connect
              </button>
            </div>
          </div>

          {/* Massive Edge-to-Edge Split-Tone "PORTFOLIO" Backdrop Typography */}
          <div className="relative z-10 mt-2 px-4 sm:mt-1 sm:px-10">
            <h1
              aria-label="Portfolio — Muskan Jain"
              className="font-poster flex w-full select-none items-center justify-center whitespace-nowrap text-center text-[clamp(3.6rem,15.5vw,13.8rem)] uppercase leading-[0.82] tracking-[-0.015em]"
            >
              <span className="text-[#FAF3E0] drop-shadow-[0_10px_24px_rgba(20,14,4,0.28)]">
                PORT
              </span>
              <span className="text-[#211705]">FOLIO</span>
            </h1>
          </div>

          {/* Foreground 3-Column Editorial Poster Grid Overlapping "PORTFOLIO" */}
          <div className="relative z-20 -mt-10 grid items-end gap-6 px-6 pb-8 sm:-mt-16 sm:grid-cols-12 sm:gap-6 sm:px-12 sm:pb-10 lg:-mt-28 xl:-mt-32">
            {/* Bottom-Left Stacked Tagline */}
            <div className="order-2 hidden pb-4 sm:order-1 sm:col-span-3 sm:block">
              <p className="font-display text-sm font-semibold uppercase leading-[1.42] tracking-[0.16em] text-[#FAF3E0] lg:text-base">
                TURNING
                <br />
                DATA
                <br />
                INTO
                <br />
                MEANINGFUL
                <br />
                INTELLIGENCE.
              </p>
              <div className="mt-4 h-[2px] w-10 bg-[#FAF3E0]/85" />
            </div>

            {/* Center Large Portrait Cutout Overlapping PORTFOLIO */}
            <div className="order-1 flex justify-center sm:order-2 sm:col-span-5">
              <div className="relative -mb-8 sm:-mb-10">
                <img
                  src={PORTFOLIO_DATA.identity.portraitCutoutPath}
                  alt="Muskan Jain"
                  className="h-[300px] w-auto object-contain object-bottom drop-shadow-[14px_18px_28px_rgba(18,13,4,0.78)] sm:h-[370px] md:h-[430px] lg:h-[480px]"
                />
              </div>
            </div>

            {/* Right-Side Overlapping Handwritten Signature + Surname + Role + Intro + CTAs */}
            <div className="order-3 flex flex-col items-center text-center sm:col-span-4 sm:items-start sm:pb-3 sm:text-left">
              {/* Flowing Script First Name overlapping dark FOLIO area */}
              <div className="relative sm:-ml-8 sm:-mt-10">
                <span className="font-script block -rotate-6 text-5xl leading-none text-[#FAF3E0] drop-shadow-[0_6px_16px_rgba(20,14,4,0.55)] sm:text-6xl md:text-7xl lg:text-8xl">
                  Muskan
                </span>
                <span className="font-poster mt-1 block pl-8 text-4xl uppercase leading-[0.88] tracking-[0.04em] text-[#211705] sm:pl-16 sm:text-5xl lg:text-6xl">
                  JAIN
                </span>
              </div>

              <p className="mt-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#FAF3E0] lg:text-sm">
                {PORTFOLIO_DATA.identity.heroRole}
              </p>
              <div className="my-3 h-[1.5px] w-10 bg-[#FAF3E0]/75" />

              <p className="max-w-sm text-xs leading-relaxed text-[#FAF3E0]/92 sm:text-sm">
                {PORTFOLIO_DATA.identity.heroIntro}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <MagneticButton
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF3E0] px-6 py-3 font-display text-xs font-bold text-[#14120B] shadow-[0_8px_22px_rgba(20,14,4,0.35)] transition-all hover:bg-[#F2C968] sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Explore Work</span>
                </MagneticButton>

                <MagneticButton
                  href={PORTFOLIO_DATA.identity.resumePath}
                  download={PORTFOLIO_DATA.identity.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF3E0]/60 bg-[#1B170D]/80 px-6 py-3 font-display text-xs font-semibold text-[#FAF3E0] transition-all hover:border-[#FAF3E0] hover:bg-[#14120B] sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#F2C968]" />
                  <span>Resume</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ==================== 3. GEOMETRIC BRIDGE & 3D METALLIC EMBLEM ==================== */}
        <div className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-6 sm:px-8">
          {/* Left Cream Pill Button (GitHub) */}
          <a
            href={PORTFOLIO_DATA.contact.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Muskan Jain on GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F2C968]/50 bg-[#FAF3E0] text-[#14120B] shadow-[0_10px_25px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#F2C968]"
          >
            <Github className="h-5 w-5" />
          </a>

          {/* Center Golden Bracket + Metallic Monogram Emblem */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="h-10 w-36 rounded-full border-2 border-[#D4A237]/50 bg-[#D4A237]/15 blur-[1px] sm:w-52"
            />
            <div className="absolute flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FAF3E0]/75 bg-gradient-to-br from-[#F4EFE4] via-[#BFB8A6] to-[#6E6758] font-serif-editorial text-xl font-bold text-[#1B170D] shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
              M
            </div>
          </div>

          {/* Right Cream Pill Button (LinkedIn / Email) */}
          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Muskan Jain on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F2C968]/50 bg-[#FAF3E0] text-[#14120B] shadow-[0_10px_25px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#F2C968]"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              aria-label="Email Muskan Jain"
              className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-[#F2C968]/50 bg-[#FAF3E0] text-[#14120B] shadow-[0_10px_25px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#F2C968] sm:flex"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* ==================== 4. EXPERIENCE & HIGHLIGHTS FROSTED CARD ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto mt-3 max-w-5xl"
        >
          {/* Floating Top Header Pill */}
          <div className="relative z-20 mx-auto -mb-5 w-fit rounded-2xl border border-[#FAF3E0]/75 bg-gradient-to-b from-[#FAF3E0] to-[#D6CCB4] px-8 py-2.5 text-center text-[#14120B] shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A3D1C]">
              Data · Engineering · Analytics
            </p>
            <h2 className="font-display text-sm font-bold tracking-[0.14em] sm:text-base">
              EXPERIENCE &amp; MILESTONES
            </h2>
          </div>

          {/* Warm Amber/Gold Container Card */}
          <div className="relative rounded-[2rem] border border-[#F2C968]/45 bg-gradient-to-b from-[#E0B145]/90 via-[#C7932B]/88 to-[#9E731D]/92 px-6 pb-8 pt-10 text-center shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] sm:px-10">
            {/* Left Floating Pixel Companion */}
            <div className="absolute -left-3 top-6 hidden sm:block">
              <PixelGhostBadge flip />
            </div>

            {/* Right Floating Pill Tag */}
            <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 rounded-xl border border-[#FAF3E0]/70 bg-[#FAF3E0]/90 px-3.5 py-2 text-xs font-semibold text-[#1B170D] shadow-lg md:block">
              TMU · 2023–Present
            </div>

            <ul className="mx-auto max-w-2xl space-y-1.5 text-xs font-medium leading-relaxed text-[#14120B] sm:text-sm">
              {highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ==================== 5. INTERACTIVE 5-CARD FANNED CAROUSEL + TOOL DOCK ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="relative mx-auto mt-10 max-w-5xl"
        >
          {/* Left & Right Golden Bracket Arcs */}
          <div className="relative flex items-center justify-center py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-2 hidden h-36 w-8 rounded-l-full border-l-[6px] border-[#D4A237]/80 sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 hidden h-36 w-8 rounded-r-full border-r-[6px] border-[#D4A237]/80 sm:block"
            />

            {/* Fanned Card Deck */}
            <div className="relative flex h-64 w-full items-center justify-center sm:h-72">
              {SHOWCASE_CARDS.map((card, index) => {
                const offset = index - activeCardIndex;
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;

                // Subtle fan placement
                const translateX = offset * 84;
                const translateY = absOffset * 10;
                const rotateDeg = offset * 5.5;
                const scale = isCenter ? 1 : Math.max(0.82, 1 - absOffset * 0.08);
                const zIndex = 30 - absOffset * 5;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      if (isCenter) {
                        scrollToSection(card.target);
                      } else {
                        setActiveCardIndex(index);
                      }
                    }}
                    style={{
                      transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                      zIndex,
                    }}
                    className={`absolute flex h-56 w-40 flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-b ${card.bgClass} p-4 text-left shadow-[0_18px_38px_rgba(0,0,0,0.75)] transition-all duration-300 sm:h-64 sm:w-48 ${
                      isCenter
                        ? 'border-[#F2C968] ring-2 ring-[#F2C968]/45'
                        : 'border-white/20 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <span className="inline-block rounded-full border border-[#F2C968]/45 bg-[#14120B]/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#F2C968]">
                        {card.badge}
                      </span>
                      <h3 className="mt-3 font-display text-sm font-bold leading-snug text-[#FAF3E0] sm:text-base">
                        {card.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] font-semibold text-[#F2C968]">
                        {card.metric}
                      </p>
                    </div>

                    <div className="space-y-2 border-t border-white/15 pt-2.5">
                      <p className="text-[10px] leading-relaxed text-[#FAF3E0]/80 sm:text-[11px]">
                        {card.summary}
                      </p>
                      <span className="inline-block font-pixel text-[9px] uppercase text-[#F2C968]">
                        {isCenter ? 'Open Section →' : 'Focus'}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous showcase card"
                className="absolute left-3 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-[#F2C968]/50 bg-[#1B170D]/90 text-[#FAF3E0] shadow-lg transition-colors hover:bg-[#D4A237] hover:text-[#14120B] sm:left-24"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next showcase card"
                className="absolute right-3 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-[#F2C968]/50 bg-[#1B170D]/90 text-[#FAF3E0] shadow-lg transition-colors hover:bg-[#D4A237] hover:text-[#14120B] sm:right-24"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Pill Action Label Below Carousel */}
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="rounded-full border border-[#F2C968]/45 bg-[#6E5520]/85 px-7 py-2 font-pixel text-xs tracking-[0.18em] text-[#FAF3E0] shadow-[0_10px_24px_rgba(0,0,0,0.5)] transition-all hover:bg-[#D4A237] hover:text-[#14120B]"
            >
              EXPLORE PROJECTS
            </button>
          </div>

          {/* Bottom Tech Stack App-Icon Dock */}
          <div className="mx-auto mt-6 flex w-fit flex-wrap items-center justify-center gap-3 rounded-3xl border border-[#F2C968]/35 bg-gradient-to-b from-[#B38629]/80 to-[#6D5016]/90 px-5 py-3.5 shadow-[0_20px_45px_rgba(0,0,0,0.75)]">
            {TOOL_DOCK.map((tool) => (
              <button
                key={tool.label}
                type="button"
                onClick={() => scrollToSection('skills')}
                title={tool.label}
                aria-label={`View ${tool.label} in Skills`}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-gradient-to-br ${tool.bg} font-display text-xs font-extrabold ${tool.text} shadow-md transition-transform hover:-translate-y-1 hover:scale-105`}
              >
                {tool.short}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
