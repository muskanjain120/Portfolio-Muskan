import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MagneticButton } from '../ui/MagneticButton';

export const Navbar: React.FC = () => {
  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#080B12]/78 py-3 backdrop-blur-xl shadow-[0_12px_40px_-16px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group inline-flex items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#5B8CFF]/40 bg-[#101622]/90 font-display text-sm font-bold tracking-wider text-[#F5F7FF] transition-colors group-hover:border-[#00D9FF]">
              MJ
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-[0.14em] text-[#F5F7FF]">
                MUSKAN JAIN
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A0A9BA]">
                Data · AI &amp; ML
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#101622]/65 p-1.5 backdrop-blur-xl lg:flex"
          >
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F7FF]'
                      : 'text-[#A0A9BA] hover:text-[#F5F7FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#5B8CFF]/40 bg-gradient-to-r from-[#5B8CFF]/25 via-[#00D9FF]/15 to-[#9275FF]/20 shadow-[0_0_18px_rgba(91,140,255,0.22)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Resume CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumePath}
              download={PORTFOLIO_DATA.identity.resumeFileName}
              className="hidden items-center gap-2 rounded-full border border-[#00D9FF]/35 bg-[#5B8CFF]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#F5F7FF] backdrop-blur-md transition-all hover:border-[#00D9FF] hover:bg-[#5B8CFF]/25 hover:shadow-[0_0_24px_rgba(0,217,255,0.25)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
              <span>Resume</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101622]/80 text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#5B8CFF]/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#080B12]/92 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-24">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
                {PORTFOLIO_DATA.navigation.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.3 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 font-display text-lg font-medium transition-all ${
                        isActive
                          ? 'border-[#5B8CFF]/45 bg-[#5B8CFF]/15 text-[#F5F7FF]'
                          : 'border-white/[0.06] bg-[#101622]/50 text-[#A0A9BA] hover:text-[#F5F7FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#00D9FF]">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="space-y-3 border-t border-white/10 pt-6">
                <a
                  href={PORTFOLIO_DATA.identity.resumePath}
                  download={PORTFOLIO_DATA.identity.resumeFileName}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#5B8CFF] to-[#00D9FF] px-5 py-3.5 font-display text-sm font-semibold text-[#080B12] shadow-[0_0_28px_rgba(0,217,255,0.3)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
