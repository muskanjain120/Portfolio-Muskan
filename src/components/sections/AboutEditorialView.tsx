import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface AboutEditorialViewProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

type EditorialTab = 'profile' | 'arsenal' | 'milestones';

export const AboutEditorialView: React.FC<AboutEditorialViewProps> = ({
  isOpen,
  onClose,
  onNavigateHomeSection,
}) => {
  const [activeTab, setActiveTab] = useState<EditorialTab>('profile');
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const specRows = [
    { icon: User, label: 'Full Name', value: PORTFOLIO_DATA.identity.name },
    { icon: Sparkles, label: 'Title', value: 'Aspiring Data Analyst · AI & ML' },
    {
      icon: GraduationCap,
      label: 'Degree',
      value: 'B.Tech (AI, ML & Deep Learning)',
    },
    {
      icon: Briefcase,
      label: 'University',
      value: PORTFOLIO_DATA.identity.university,
    },
    { icon: Calendar, label: 'Duration', value: 'August 2023 – Present' },
    { icon: MapPin, label: 'Location', value: PORTFOLIO_DATA.identity.location },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="About Muskan Jain — Editorial Profile"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#EAE7DF] pt-16 text-[#161719] sm:pt-20"
        >
          {/* Subtle Seigaiha (Japanese Wave) Watermark Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 opacity-[0.045]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'%3E%3Cpath d='M0 40c13.3 0 20-10 40-10s26.7 10 40 10M0 30c13.3 0 20-10 40-10s26.7 10 40 10M0 20c13.3 0 20-10 40-10s26.7 10 40 10M0 10c13.3 0 20-10 40-10s26.7 10 40 10' fill='none' stroke='%23161719' stroke-width='1.2'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Faint Giant Editorial Background Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 flex items-center justify-between overflow-hidden px-10 opacity-[0.04]"
          >
            <span className="font-poster select-none text-[18rem] leading-none text-[#161719] xl:text-[26rem]">
              知
            </span>
            <span className="font-poster select-none text-[18rem] leading-none text-[#161719] xl:text-[26rem]">
              創
            </span>
          </div>

          {/* Top-Left & Bottom-Right Ornate Monochrome Filigree Corners */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none fixed left-0 top-16 h-24 w-24 text-[#161719] opacity-90 sm:top-[4.25rem] sm:h-32 sm:w-32"
          >
            <path
              d="M0,0 L160,0 C120,16 105,36 86,58 C70,76 42,84 22,108 C10,122 4,142 0,160 Z"
              fill="currentColor"
            />
            <circle cx="48" cy="36" r="10" fill="#EAE7DF" />
            <circle cx="26" cy="70" r="7" fill="#EAE7DF" />
            <path
              d="M14,22 Q45,10 68,30 Q42,46 18,48 Z"
              fill="none"
              stroke="#EAE7DF"
              strokeWidth="2"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none fixed bottom-0 right-0 h-28 w-28 rotate-180 text-[#161719] opacity-90 sm:h-36 sm:w-36"
          >
            <path
              d="M0,0 L160,0 C120,16 105,36 86,58 C70,76 42,84 22,108 C10,122 4,142 0,160 Z"
              fill="currentColor"
            />
            <circle cx="48" cy="36" r="10" fill="#EAE7DF" />
            <circle cx="26" cy="70" r="7" fill="#EAE7DF" />
          </svg>

          {/* Main Full-Width Paper Canvas Container */}
          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-between px-5 py-6 sm:px-10 lg:px-16 lg:py-8">
            {/* ==================== TOP EDITORIAL SUB-BAR ==================== */}
            <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#161719]/15 bg-white/55 px-5 py-3 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-[#161719]/30 bg-[#EAE7DF] px-4 py-1.5 font-mono text-xs font-semibold text-[#161719] transition-all hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </button>
                <div className="hidden md:block">
                  <p className="font-display text-sm font-bold tracking-[0.14em] text-[#161719]">
                    MUSKAN JAIN
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A5C5E]">
                    Data Analyst / AI &amp; ML Enthusiast
                  </p>
                </div>
              </div>

              {/* Navigation Tabs & Section Links */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                {(
                  [
                    { id: 'profile', label: 'ABOUT' },
                    { id: 'arsenal', label: 'STACK' },
                    { id: 'milestones', label: 'TIMELINE' },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] transition-all ${
                        active
                          ? 'rounded-full bg-[#161719] text-[#EAE7DF]'
                          : 'text-[#5A5C5E] hover:text-[#161719]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}

                <span className="hidden h-4 w-px bg-[#161719]/20 sm:inline-block" />

                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('projects')}
                  className="hidden px-2 py-1 font-mono text-[11px] tracking-[0.14em] text-[#5A5C5E] transition-colors hover:text-[#B92B27] sm:inline-block"
                >
                  PROJECTS ↗
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('contact')}
                  className="hidden px-2 py-1 font-mono text-[11px] tracking-[0.14em] text-[#5A5C5E] transition-colors hover:text-[#B92B27] sm:inline-block"
                >
                  CONTACT ↗
                </button>
              </div>
            </header>

            {/* ==================== CENTER FULL-WIDTH 12-COL EDITORIAL SPREAD ==================== */}
            <div className="my-6 grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* LEFT SIDEBAR INDEX MARK (Wide Screens Only, Fills Left Edge) */}
              <div className="hidden flex-col items-center justify-between self-stretch py-6 xl:col-span-1 xl:flex">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5A5C5E] [writing-mode:vertical-rl]">
                  PORTFOLIO · EDITION 2025
                </span>
                <div className="h-28 w-px bg-[#161719]/25" />
                <span className="font-mono text-[11px] font-semibold text-[#B92B27] [writing-mode:vertical-rl]">
                  01 / PROFILE
                </span>
              </div>

              {/* LEFT CONTENT COLUMN: Editorial Name, Crimson Script, Summary, Spec Sheet & Quote */}
              <div className="space-y-6 lg:col-span-6 xl:col-span-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5A5C5E]">
                    Turning Data Into Insights, Ideas Into Intelligence.
                  </p>

                  {/* Oversized Condensed Editorial Name + Overlapping Red Script */}
                  <div className="relative mt-3">
                    <h1 className="font-poster text-5xl uppercase leading-[0.88] tracking-[0.02em] text-[#161719] sm:text-7xl xl:text-[5.25rem]">
                      MUSKAN JAIN
                    </h1>
                    <span
                      className="font-script pointer-events-none block -mt-4 pl-10 -rotate-3 text-4xl text-[#B92B27] sm:-mt-6 sm:pl-20 sm:text-6xl"
                      style={{
                        textShadow:
                          '0 2px 0 #EAE7DF, 2px 0 0 #EAE7DF, -2px 0 0 #EAE7DF, 0 -2px 0 #EAE7DF',
                      }}
                    >
                      Data &amp; AI
                    </span>
                  </div>
                </div>

                {/* Switchable Content Tabs */}
                {activeTab === 'profile' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#161719]">
                        ABOUT ME
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3A3B3D] sm:text-base">
                        {PORTFOLIO_DATA.identity.professionalSummary}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#5A5C5E] sm:text-sm">
                        {PORTFOLIO_DATA.identity.resumeDetailNote}
                      </p>
                    </div>

                    {/* Barcode-Topped Spec Sheet Box */}
                    <div className="rounded-2xl border border-[#161719]/25 bg-white/55 p-5 shadow-sm backdrop-blur-sm sm:p-6">
                      <div className="mb-4 flex items-center justify-between border-b border-[#161719]/15 pb-3">
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 4, 1].map(
                            (w, idx) => (
                              <span
                                key={idx}
                                className="h-5 bg-[#161719]"
                                style={{ width: `${w * 2}px` }}
                              />
                            )
                          )}
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#5A5C5E]">
                          IND / 2025 / MJ-AIML
                        </span>
                      </div>

                      <dl className="space-y-2.5 text-xs sm:text-sm">
                        {specRows.map((row) => {
                          const Icon = row.icon;
                          return (
                            <div
                              key={row.label}
                              className="grid grid-cols-12 items-center gap-2"
                            >
                              <dt className="col-span-5 flex items-center gap-2 font-medium text-[#5A5C5E]">
                                <Icon className="h-3.5 w-3.5 text-[#B92B27]" />
                                <span>{row.label}</span>
                              </dt>
                              <dd className="col-span-7 font-semibold text-[#161719]">
                                : {row.value}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                    </div>

                    {/* Editorial Pull Quote */}
                    <blockquote className="flex items-start gap-4 border-l-2 border-[#B92B27] pl-4">
                      <span className="font-serif-editorial text-4xl leading-none text-[#161719]">
                        &ldquo;
                      </span>
                      <p className="font-display text-sm font-bold uppercase leading-snug tracking-[0.08em] text-[#161719] sm:text-base">
                        Turning complex datasets into clear, actionable
                        intelligence.
                      </p>
                    </blockquote>
                  </motion.div>
                )}

                {activeTab === 'arsenal' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#161719]">
                      CORE TECHNICAL ARSENAL
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {PORTFOLIO_DATA.skillCategories.map((cat) => (
                        <div
                          key={cat.id}
                          className="rounded-xl border border-[#161719]/20 bg-white/55 p-4"
                        >
                          <p className="font-display text-xs font-bold uppercase tracking-wider text-[#B92B27]">
                            {cat.title}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#161719]">
                            {cat.skills.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'milestones' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#161719]">
                      INTERNSHIPS &amp; RECOGNITION
                    </h2>
                    <div className="space-y-3">
                      {PORTFOLIO_DATA.experiences.map((exp) => (
                        <div
                          key={exp.id}
                          className="rounded-xl border border-[#161719]/20 bg-white/55 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-display text-sm font-bold text-[#161719]">
                              {exp.role}
                            </p>
                            <span className="font-mono text-[10px] text-[#B92B27]">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#5A5C5E]">
                            {exp.company} · {exp.location}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#3A3B3D]">
                            {exp.description}
                          </p>
                        </div>
                      ))}

                      <div className="rounded-xl border border-[#161719]/20 bg-white/55 p-4">
                        <p className="mb-2 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#B92B27]">
                          <Award className="h-3.5 w-3.5" />
                          <span>Certifications &amp; Honours</span>
                        </p>
                        <p className="text-xs leading-relaxed text-[#161719]">
                          {PORTFOLIO_DATA.certifications
                            .map((c) => `${c.title} (${c.issuer})`)
                            .join(' · ')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* RIGHT VISUAL COLUMN: Large Charcoal Circle + Portrait + Blossom + Hanko Seal */}
              <div className="relative flex flex-col items-center justify-center lg:col-span-6 xl:col-span-5">
                <div className="relative flex h-[380px] w-[320px] items-end justify-center sm:h-[490px] sm:w-[460px] xl:h-[540px] xl:w-[520px]">
                  {/* Dark Charcoal Circle Backdrop */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#161719] shadow-[0_28px_64px_rgba(22,23,25,0.28)] sm:h-[430px] sm:w-[430px] xl:h-[480px] xl:w-[480px]"
                  >
                    <div className="absolute inset-6 rounded-full border border-white/10" />
                  </div>

                  {/* Portrait Cutout Standing Proudly Over Circle */}
                  <img
                    src={PORTFOLIO_DATA.identity.portraitCutoutPath}
                    alt="Muskan Jain"
                    className="relative z-10 h-[360px] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] sm:h-[465px] xl:h-[520px]"
                  />

                  {/* Delicate Monochrome Blossom Branch Accent (Bottom-Right) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 160"
                    className="pointer-events-none absolute -bottom-2 -right-4 z-20 h-36 w-32 text-[#161719] sm:h-48 sm:w-44"
                  >
                    <path
                      d="M18,155 Q52,102 82,66 Q102,42 128,18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M62,92 Q36,72 24,48"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx="84"
                      cy="64"
                      r="12"
                      fill="#FAF7F0"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="84" cy="64" r="3.5" fill="#B92B27" />
                    <circle
                      cx="114"
                      cy="34"
                      r="10"
                      fill="#FAF7F0"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="114" cy="34" r="3" fill="#B92B27" />
                    <circle
                      cx="32"
                      cy="54"
                      r="9"
                      fill="#FAF7F0"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="32" cy="54" r="2.5" fill="#B92B27" />
                  </svg>
                </div>

                {/* Hanko Red Seal + Editorial Badge Box */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                  <div className="flex items-center gap-3 rounded-xl border border-[#161719]/25 bg-white/60 px-5 py-2.5">
                    <span className="h-3 w-3 rounded-full bg-[#B92B27]" />
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#161719]">
                      <span className="block font-bold">DATA &amp; AI FOCUS</span>
                      <span className="text-[#5A5C5E]">PYTHON · SQL · ML</span>
                    </div>
                  </div>

                  {/* Crimson Hanko Stamp */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border-2 border-[#B92B27] bg-[#B92B27] font-serif-editorial text-sm font-bold text-[#EAE7DF] shadow-sm">
                    MJ
                  </div>
                </div>
              </div>

              {/* RIGHT EDGE VERTICAL EDITORIAL STRIP (Fills Right Margin on Desktop) */}
              <div className="hidden flex-col items-center justify-between self-stretch py-6 xl:col-span-1 xl:flex">
                <div className="rounded-xl border border-[#161719]/25 bg-white/55 px-2.5 py-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#161719] [writing-mode:vertical-rl]">
                  <span className="font-bold text-[#B92B27]">●</span> RESOLVEAI ~97% · E-WASTE 89%+
                </div>
                <div className="h-24 w-px bg-[#161719]/25" />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#5A5C5E] [writing-mode:vertical-rl]">
                  TEERTHANKER MAHAVEER UNIVERSITY
                </span>
              </div>
            </div>

            {/* ==================== BOTTOM CONNECT & RESUME BAR ==================== */}
            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#161719]/20 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5A5C5E]">
                  Connect With Me
                </span>

                <a
                  href={PORTFOLIO_DATA.contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#161719]/25 bg-white/65 text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#161719]/25 bg-white/65 text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#161719]/25 bg-white/65 text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.contact.phoneHref}
                  aria-label="Phone"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#161719]/25 bg-white/65 text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#161719]/25 bg-white/65 px-3 py-1.5 font-mono text-[11px] text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#EAE7DF]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B92B27]" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PORTFOLIO_DATA.contact.email}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PORTFOLIO_DATA.identity.resumePath}
                download={PORTFOLIO_DATA.identity.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-[#161719] px-5 py-2 font-display text-xs font-semibold text-[#EAE7DF] transition-colors hover:bg-[#B92B27]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </footer>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
