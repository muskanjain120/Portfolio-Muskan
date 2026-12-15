import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Brain,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Download,
  Layers,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { Skills3DCanvas } from '../three/Skills3DCanvas';

interface SkillsShowcaseViewProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

const DOMAIN_ICONS: Record<string, React.ElementType> = {
  programming: Code2,
  'data-analysis': Database,
  'big-data': Layers,
  visualization: BarChart3,
  'machine-learning': Brain,
  tools: Wrench,
};

const APPLIED_MAPPING: Record<string, string> = {
  programming: 'Used in ResolveAI NLP pipeline & E-Waste ML feature scripts',
  'data-analysis': 'Applied during Edunet–AICTE & Codec Technologies internships',
  'big-data': 'HDFS, MapReduce, Hive & Spark fundamentals for scalable batch jobs',
  visualization: 'Communicating sustainability & business findings visually',
  'machine-learning': 'Random Forest (89%+) & TF-IDF ticket classification (~97%)',
  tools: 'Daily collaborative workflow across Git, GitHub, Jupyter & VS Code',
};

export const SkillsShowcaseView: React.FC<SkillsShowcaseViewProps> = ({
  isOpen,
  onClose,
  onNavigateHomeSection,
}) => {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const categories = PORTFOLIO_DATA.skillCategories;
  const featuredCategory = categories[featuredIndex] ?? categories[0];
  const FeaturedIcon = DOMAIN_ICONS[featuredCategory.id] ?? Code2;

  const totalSkillCount = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.skills.length, 0),
    [categories]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (skill) =>
            skill.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [categories, searchQuery]);

  const handleNextCategory = () => {
    setFeaturedIndex((prev) => (prev + 1) % categories.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Muskan Jain — Technical Skills Lab"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#F4F1EA] pt-16 text-[#1E211C] sm:pt-20"
        >
          {/* Full-Page Subtle 3D Ambient Geometric Background */}
          <Skills3DCanvas activeTrigger={featuredCategory.id} />

          <div className="relative z-10 mx-auto w-full max-w-[1520px] px-4 py-5 sm:px-8 lg:px-12 lg:py-6">
            {/* ==================== SUB-NAV BAR (KEPT AS REQUESTED) ==================== */}
            <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#1E211C]/10 bg-[#FAF8F3]/90 px-5 py-3.5 shadow-[0_12px_34px_-18px_rgba(30,33,28,0.2)] backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E211C]/20 bg-[#F4F1EA] px-4 py-1.5 font-sans text-xs font-semibold text-[#1E211C] transition-colors hover:bg-[#1E211C] hover:text-[#FAF8F3]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </button>

                <nav
                  aria-label="Skill Domains"
                  className="hidden items-center gap-4 text-xs font-medium text-[#5A5F55] xl:flex"
                >
                  {categories.map((cat, idx) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      className={`transition-colors ${
                        featuredIndex === idx
                          ? 'font-semibold text-[#1E211C] underline decoration-[#A68B71] underline-offset-4'
                          : 'hover:text-[#1E211C]'
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </nav>
              </div>

              <p className="font-display text-sm font-bold tracking-[0.28em] text-[#1E211C]">
                MUSKAN JAIN
              </p>

              <div className="flex items-center gap-2.5">
                <div className="relative hidden sm:block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E7B68]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter skill..."
                    className="w-40 rounded-full border border-[#1E211C]/15 bg-[#F4F1EA] py-1.5 pl-8 pr-3 text-xs text-[#1E211C] placeholder-[#6E7B68] outline-none focus:border-[#6E7B68]"
                  />
                </div>

                <a
                  href={PORTFOLIO_DATA.identity.resumePath}
                  download={PORTFOLIO_DATA.identity.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1E211C]/20 bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-semibold text-[#1E211C] transition-colors hover:bg-[#1E211C] hover:text-[#FAF8F3]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{totalSkillCount} Skills · PDF</span>
                </a>
              </div>
            </header>

            {/* ==================== MAIN HERO STAGE (NO CENTER SPHERE) ==================== */}
            <div className="relative mt-5 overflow-hidden rounded-[2.2rem] border border-[#1E211C]/10 bg-[#FAF8F3]/90 p-5 shadow-[0_24px_60px_-24px_rgba(30,33,28,0.18)] backdrop-blur-md sm:p-8 lg:p-10">
              {/* Split Headline Row */}
              <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-display text-2xl font-semibold italic text-[#1E211C] sm:text-3xl">
                    Define Your
                  </p>
                  <h1 className="font-poster text-6xl uppercase leading-[0.86] tracking-wide text-[#6E7B68] sm:text-7xl xl:text-[5.25rem]">
                    SKILLS
                  </h1>
                </div>

                <div className="hidden flex-1 items-center justify-center px-6 lg:flex">
                  <div className="h-px w-full bg-[#1E211C]/15" />
                  <span className="mx-4 shrink-0 rounded-full border border-[#1E211C]/15 bg-[#F4F1EA] px-4 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5F55]">
                    {featuredCategory.title}
                  </span>
                  <div className="h-px w-full bg-[#1E211C]/15" />
                </div>

                <div className="flex items-start justify-end text-right">
                  <div>
                    <p className="font-display text-2xl font-semibold italic text-[#1E211C] sm:text-3xl">
                      Master Every
                    </p>
                    <p className="font-poster text-6xl uppercase leading-[0.86] tracking-wide text-[#A68B71] sm:text-7xl xl:text-[5.25rem]">
                      STACK
                    </p>
                  </div>
                  <Sparkles className="ml-3 mt-1 h-7 w-7 shrink-0 text-[#A68B71]" />
                </div>
              </div>

              {/* Sage-Olive Rounded Stage Panel */}
              <div className="relative mt-6 rounded-[2rem] bg-[#85917E] p-6 text-[#FAF8F3] sm:p-8 lg:p-10">
                {/* Soft Overlapping Leaf/Oval Backdrop Shapes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
                >
                  <div className="absolute left-1/2 top-1/2 h-48 w-80 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full bg-[#97A390]/45" />
                  <div className="absolute left-[38%] top-[16%] h-36 w-64 rotate-12 rounded-full bg-[#97A390]/35" />
                </div>

                <div className="relative z-20 grid items-center gap-8 lg:grid-cols-12">
                  {/* LEFT CONTENT BLOCK */}
                  <div className="space-y-6 lg:col-span-5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#FAF8F3]/90">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Technical Arsenal</span>
                    </span>

                    <div>
                      <h2 className="font-display text-3xl font-semibold leading-tight text-[#FAF8F3] sm:text-4xl">
                        Where Data Meets Precision
                      </h2>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF8F3]/88">
                        A structured toolkit spanning Python, SQL, Hadoop,
                        Tableau, Power BI, and Scikit-learn to clean, model, and
                        explain complex datasets.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigateHomeSection('projects')}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#1E211C] px-6 py-3 font-display text-xs font-semibold text-[#FAF8F3] shadow-lg transition-transform hover:-translate-y-0.5"
                      >
                        <span>Explore Projects</span>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#FAF8F3]/40">
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </button>
                    </div>

                    {/* Sand-Cream Summary Pill */}
                    <div className="inline-flex items-center gap-3.5 rounded-2xl bg-[#E7DFD3] px-4 py-3 text-[#1E211C] shadow-md">
                      <div className="flex -space-x-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#E7DFD3] bg-[#6E7B68] font-mono text-[10px] font-bold text-white">
                          Py
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#E7DFD3] bg-[#A68B71] font-mono text-[10px] font-bold text-white">
                          SQL
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#E7DFD3] bg-[#1E211C] font-mono text-[10px] font-bold text-white">
                          ML
                        </span>
                      </div>
                      <div>
                        <p className="font-display text-xs font-bold">
                          6 Core Categories
                        </p>
                        <p className="text-[11px] text-[#5A5F55]">
                          {totalSkillCount} Verified Skills &amp; Tools
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MIDDLE: CLEAN DOMAIN SELECTOR LIST (REPLACES CENTER 3D BALL) */}
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
                    {categories.map((cat, idx) => {
                      const Icon = DOMAIN_ICONS[cat.id] ?? Code2;
                      const active = idx === featuredIndex;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setFeaturedIndex(idx)}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                            active
                              ? 'border-[#FAF8F3] bg-[#1E211C] text-[#FAF8F3] shadow-lg'
                              : 'border-[#FAF8F3]/25 bg-[#FAF8F3]/12 text-[#FAF8F3] hover:bg-[#FAF8F3]/22'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-4 w-4 shrink-0 text-[#E7DFD3]" />
                            <span className="font-display text-xs font-semibold">
                              {cat.title}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] opacity-80">
                            {cat.skills.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* RIGHT: 3 DOMAIN HIGHLIGHTS + FEATURED CATEGORY CARD */}
                  <div className="space-y-5 lg:col-span-4">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[
                        { icon: Database, label: 'ETL Pipelines' },
                        { icon: Brain, label: 'Predictive ML' },
                        { icon: BarChart3, label: 'BI Analytics' },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="flex flex-col items-center gap-1.5 rounded-2xl bg-[#FAF8F3]/12 p-2.5 backdrop-blur-sm"
                          >
                            <Icon className="h-5 w-5 text-[#FAF8F3]" />
                            <span className="text-[11px] font-medium leading-tight text-[#FAF8F3]">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="relative rounded-3xl bg-[#FAF8F3] p-5 text-[#1E211C] shadow-xl">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7B68]">
                          Featured Domain ({featuredIndex + 1}/{categories.length})
                        </span>
                        <FeaturedIcon className="h-4 w-4 text-[#A68B71]" />
                      </div>

                      <motion.div
                        key={featuredCategory.id}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3"
                      >
                        <h3 className="font-display text-lg font-bold text-[#1E211C]">
                          {featuredCategory.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#5A5F55]">
                          {APPLIED_MAPPING[featuredCategory.id]}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {featuredCategory.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-[#1E211C]/12 bg-[#EFECE3] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1E211C]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </motion.div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#1E211C]/10 pt-3.5">
                        <span className="font-mono text-[11px] text-[#6E7B68]">
                          {featuredCategory.skills.length} tools
                        </span>

                        <button
                          type="button"
                          onClick={handleNextCategory}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1E211C] px-4 py-1.5 font-display text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#6E7B68]"
                        >
                          <span>Next Domain</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ==================== BELOW STAGE: FULL INTERACTIVE MATRIX & WORKFLOW ==================== */}
            <div className="mt-6 grid gap-5 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-[2rem] border border-[#1E211C]/10 bg-[#E7DFD3]/92 p-6 backdrop-blur-sm lg:col-span-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E7B68]">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Analytics Workflow</span>
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#1E211C]">
                    From Raw Tables to Clear Insights
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A5F55]">
                    Every skill listed here has been applied across B.Tech AI &amp;
                    ML coursework, Codec Technologies, Edunet–AICTE, ResolveAI,
                    or E-Waste Classification.
                  </p>
                </div>

                <div className="relative mt-5 sm:hidden">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E7B68]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search skills..."
                    className="w-full rounded-full border border-[#1E211C]/15 bg-[#FAF8F3] py-2 pl-9 pr-3 text-xs text-[#1E211C] outline-none"
                  />
                </div>

                <div className="mt-6 space-y-2">
                  {[
                    '01. Query & Ingest (SQL, REST, HDFS)',
                    '02. Cleanse & EDA (Python, Pandas, NumPy)',
                    '03. Model & Evaluate (Scikit-learn, NLP)',
                    '04. Visualise (Tableau, Power BI, Seaborn)',
                  ].map((step) => (
                    <div
                      key={step}
                      className="rounded-xl bg-[#FAF8F3] px-3.5 py-2 font-mono text-[11px] font-medium text-[#1E211C]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                {filteredCategories.map((cat) => {
                  const Icon = DOMAIN_ICONS[cat.id] ?? Code2;
                  const origIdx = categories.findIndex((c) => c.id === cat.id);
                  const isFocused = origIdx === featuredIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFeaturedIndex(origIdx)}
                      className={`flex flex-col justify-between rounded-3xl border p-5 text-left transition-all ${
                        isFocused
                          ? 'border-[#6E7B68] bg-[#FAF8F3] shadow-lg ring-2 ring-[#85917E]/40'
                          : 'border-[#1E211C]/10 bg-[#FAF8F3]/85 hover:border-[#6E7B68]/50 hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#85917E]/20 text-[#5C6956]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[10px] text-[#6E7B68]">
                            {cat.skills.length} items
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-base font-bold text-[#1E211C]">
                          {cat.title}
                        </h4>
                        <p className="mt-0.5 text-[11px] text-[#5A5F55]">
                          {cat.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {cat.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] text-[#1E211C]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
