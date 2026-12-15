import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#F2C968]/15 bg-[#14120B] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F2C968]/45 bg-[#1E1A0F] font-serif-editorial text-sm font-bold text-[#FAF3E0]">
                MJ
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-wider text-[#FAF3E0]">
                  {PORTFOLIO_DATA.identity.displayName}
                </p>
                <p className="text-xs text-[#C4B99D]">
                  {PORTFOLIO_DATA.identity.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#C4B99D]">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#F2C968]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              aria-label="Email Muskan Jain"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2C968]/20 bg-[#1E1A0F] text-[#C4B99D] transition-all hover:border-[#F2C968]/60 hover:text-[#F2C968]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Muskan Jain on LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2C968]/20 bg-[#1E1A0F] text-[#C4B99D] transition-all hover:border-[#F2C968]/60 hover:text-[#F2C968]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Muskan Jain on GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2C968]/20 bg-[#1E1A0F] text-[#C4B99D] transition-all hover:border-[#F2C968]/60 hover:text-[#F2C968]"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#C4B99D]/85 sm:flex-row sm:items-center">
          <p>© {year} Muskan Jain. Crafted for Data Analytics &amp; AI/ML.</p>
          <a
            href={PORTFOLIO_DATA.identity.resumePath}
            download={PORTFOLIO_DATA.identity.resumeFileName}
            className="inline-flex items-center gap-1 text-[#F2C968] transition-opacity hover:opacity-80"
          >
            <span>Download Resume PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
