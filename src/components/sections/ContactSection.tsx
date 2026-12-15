import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { MagneticButton } from '../ui/MagneticButton';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedNotice, setPreparedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard access denied fallback
    }
  };

  const buildMailtoHref = () => {
    const subjectText = formState.subject.trim() || 'Portfolio Inquiry';
    const bodyLines = [
      `Hi Muskan,`,
      '',
      formState.message.trim() || 'I would love to connect regarding an opportunity.',
      '',
      `From: ${formState.name.trim() || 'Visitor'} (${formState.email.trim() || 'no email provided'})`,
    ];
    return `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreparedNotice(true);
    window.location.href = buildMailtoHref();
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2C968]/20 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="08"
          eyebrow="Contact"
          heading="Let's Create Something Intelligent Together."
          description="Open to Data Analyst, AI/ML Engineering, and Data Science internships or collaborative analytical projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2C968]">
                Direct Channels
              </span>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#F2C968]/20 bg-[#14120B]/75 p-4">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                    className="flex min-w-0 items-center gap-3.5 transition-colors hover:text-[#F2C968]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4A237]/20 text-[#F2C968]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#C4B99D]">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-[#FAF3E0]">
                        {PORTFOLIO_DATA.contact.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F2C968]/25 bg-[#1E1A0F] text-[#C4B99D] transition-colors hover:border-[#F2C968] hover:text-[#F2C968]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#F2C968]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={PORTFOLIO_DATA.contact.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#F2C968]/20 bg-[#14120B]/75 p-4 transition-colors hover:border-[#F2C968]/55"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4A237]/20 text-[#F2C968]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#C4B99D]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#FAF3E0]">
                      {PORTFOLIO_DATA.contact.phone}
                    </p>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PORTFOLIO_DATA.contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#F2C968]/20 bg-[#14120B]/75 px-4 py-3.5 text-xs font-semibold text-[#FAF3E0] transition-all hover:border-[#F2C968]/55 hover:bg-[#D4A237]/15"
                  >
                    <Linkedin className="h-4 w-4 text-[#F2C968]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#F2C968]/20 bg-[#14120B]/75 px-4 py-3.5 text-xs font-semibold text-[#FAF3E0] transition-all hover:border-[#F2C968]/55 hover:bg-[#D4A237]/15"
                  >
                    <Github className="h-4 w-4 text-[#F2C968]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <p className="font-display text-lg font-semibold text-[#FAF3E0]">
                Prefer a concise PDF overview?
              </p>
              <p className="mt-1.5 text-sm text-[#C4B99D]">
                Download my latest resume covering internships, projects, and technical stack.
              </p>
              <div className="mt-5">
                <MagneticButton
                  href={PORTFOLIO_DATA.identity.resumePath}
                  download={PORTFOLIO_DATA.identity.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F2C968] to-[#D4A237] px-6 py-3 font-display text-xs font-semibold text-[#14120B] shadow-[0_0_24px_rgba(212,162,55,0.3)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume PDF</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-9"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-[#FAF3E0]">
                  Compose a Message
                </h3>
                <span className="font-mono text-[11px] text-[#F2C968]">
                  Opens your email client
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C4B99D]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-[#F2C968]/20 bg-[#14120B]/80 px-4 py-3 text-sm text-[#FAF3E0] placeholder-[#C4B99D]/45 outline-none transition-all focus:border-[#F2C968] focus:shadow-[0_0_0_3px_rgba(242,201,104,0.16)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C4B99D]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[#F2C968]/20 bg-[#14120B]/80 px-4 py-3 text-sm text-[#FAF3E0] placeholder-[#C4B99D]/45 outline-none transition-all focus:border-[#F2C968] focus:shadow-[0_0_0_3px_rgba(242,201,104,0.16)]"
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C4B99D]">
                  Subject
                </span>
                <input
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  placeholder="Data Analyst Opportunity / Collaboration"
                  className="w-full rounded-xl border border-[#F2C968]/20 bg-[#14120B]/80 px-4 py-3 text-sm text-[#FAF3E0] placeholder-[#C4B99D]/45 outline-none transition-all focus:border-[#F2C968] focus:shadow-[0_0_0_3px_rgba(242,201,104,0.16)]"
                />
              </label>

              <label className="mt-5 block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#C4B99D]">
                  Message
                </span>
                <textarea
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Share details about the role, dataset challenge, or project..."
                  className="w-full resize-none rounded-xl border border-[#F2C968]/20 bg-[#14120B]/80 px-4 py-3 text-sm text-[#FAF3E0] placeholder-[#C4B99D]/45 outline-none transition-all focus:border-[#F2C968] focus:shadow-[0_0_0_3px_rgba(242,201,104,0.16)]"
                />
              </label>

              {preparedNotice && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#F2C968]/35 bg-[#D4A237]/15 p-3.5 text-xs text-[#FAF3E0]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C968]" />
                  <span>
                    This static portfolio has no backend mail server—your default
                    email app was opened with a pre-filled draft to{' '}
                    <strong className="text-[#F2C968]">
                      {PORTFOLIO_DATA.contact.email}
                    </strong>
                    .
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#C4B99D]">
                  No backend mail server configured — submits via{' '}
                  <span className="font-mono text-[#FAF3E0]">mailto:</span>
                </p>

                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F2C968] to-[#D4A237] px-7 py-3.5 font-display text-sm font-semibold text-[#14120B] shadow-[0_0_28px_rgba(212,162,55,0.32)] transition-all hover:shadow-[0_0_40px_rgba(242,201,104,0.5)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Draft in Email Client</span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
