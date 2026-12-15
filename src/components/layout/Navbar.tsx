import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MagneticButton } from '../ui/MagneticButton';

interface NavbarProps {
  activeView: 'home' | 'about' | 'skills';
  onOpenAbout: () => void;
  onOpenSkills: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onOpenAbout,
  onOpenSkills,
  onNavigateHomeSection,
}) => {
  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navigation.map((item) => item.id),
    []
  );
  const scrolledSection = useActiveSection(sectionIds, 'home');
  const activeSection = activeView === 'home' ? scrolledSection : activeView;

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
    if (activeView !== 'home') return;
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, activeView]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (id === 'about') {
      onOpenAbout();
      return;
    }
    if (id === 'skills') {
      onOpenSkills();
      return;
    }
    onNavigateHomeSection(id);
  };

  const solidHeader = scrolled || activeView !== 'home';

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[95] transition-all duration-300 ${
          solidHeader
            ? 'border-b border-[#F2C968]/20 bg-[#14120B]/92 py-3 backdrop-blur-xl shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]'
            : 'bg-transparent py-4'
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
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#F2C968]/45 bg-[#1E1A0F]/90 font-serif-editorial text-sm font-bold tracking-wider text-[#FAF3E0] transition-colors group-hover:border-[#F2C968]">
              MJ
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#F2C968] shadow-[0_0_8px_#F2C968]" />
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-[0.14em] text-[#FAF3E0]">
                MUSKAN JAIN
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4B99D]">
                Data · AI &amp; ML
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-[#F2C968]/20 bg-[#1E1A0F]/80 p-1.5 backdrop-blur-xl lg:flex"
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
                      ? 'font-semibold text-[#14120B]'
                      : 'text-[#C4B99D] hover:text-[#FAF3E0]'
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
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#F2C968] to-[#D4A237] shadow-[0_0_18px_rgba(212,162,55,0.35)]"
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
              className="hidden items-center gap-2 rounded-full border border-[#F2C968]/45 bg-[#D4A237]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF3E0] backdrop-blur-md transition-all hover:border-[#F2C968] hover:bg-[#D4A237]/30 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#F2C968]" />
              <span>Resume</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2C968]/25 bg-[#1E1A0F]/85 text-[#FAF3E0] backdrop-blur-md transition-colors hover:border-[#F2C968] lg:hidden"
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
            className="fixed inset-0 z-[92] bg-[#14120B]/95 backdrop-blur-2xl lg:hidden"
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
                          ? 'border-[#F2C968]/60 bg-[#D4A237]/20 text-[#FAF3E0]'
                          : 'border-white/[0.08] bg-[#1E1A0F]/65 text-[#C4B99D] hover:text-[#FAF3E0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#F2C968]">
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
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F2C968] to-[#D4A237] px-5 py-3.5 font-display text-sm font-semibold text-[#14120B]"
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
