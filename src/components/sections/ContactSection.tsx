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
      // Fallback ignored if clipboard permissions restricted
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
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          indexNumber="08"
          eyebrow="Contact"
          heading="Let's Create Something Intelligent Together."
          description="Open to Data Analyst, AI/ML Engineering, and Data Science internships or collaborative analytical projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
                Direct Channels
              </span>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#080B12]/70 p-4">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                    className="flex min-w-0 items-center gap-3.5 transition-colors hover:text-[#00D9FF]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B8CFF]/15 text-[#5B8CFF]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A9BA]">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-[#F5F7FF]">
                        {PORTFOLIO_DATA.contact.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101622] text-[#A0A9BA] transition-colors hover:border-[#00D9FF]/50 hover:text-[#00D9FF]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#00D9FF]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={PORTFOLIO_DATA.contact.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#080B12]/70 p-4 transition-colors hover:border-[#5B8CFF]/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D9FF]/15 text-[#00D9FF]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A9BA]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#F5F7FF]">
                      {PORTFOLIO_DATA.contact.phone}
                    </p>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PORTFOLIO_DATA.contact.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#080B12]/70 px-4 py-3.5 text-xs font-semibold text-[#F5F7FF] transition-all hover:border-[#5B8CFF]/50 hover:bg-[#5B8CFF]/10"
                  >
                    <Linkedin className="h-4 w-4 text-[#5B8CFF]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#080B12]/70 px-4 py-3.5 text-xs font-semibold text-[#F5F7FF] transition-all hover:border-[#9275FF]/50 hover:bg-[#9275FF]/10"
                  >
                    <Github className="h-4 w-4 text-[#9275FF]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Resume Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <p className="font-display text-lg font-semibold text-[#F5F7FF]">
                Prefer a concise PDF overview?
              </p>
              <p className="mt-1.5 text-sm text-[#A0A9BA]">
                Download my latest resume covering internships, projects, and technical stack.
              </p>
              <div className="mt-5">
                <MagneticButton
                  href={PORTFOLIO_DATA.identity.resumePath}
                  download={PORTFOLIO_DATA.identity.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#00D9FF] px-6 py-3 font-display text-xs font-semibold text-[#080B12] shadow-[0_0_24px_rgba(0,217,255,0.28)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume PDF</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Form (Honest mailto draft composer) */}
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
                <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                  Compose a Message
                </h3>
                <span className="font-mono text-[11px] text-[#00D9FF]">
                  Opens your email client
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9BA]">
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
                    className="w-full rounded-xl border border-white/10 bg-[#080B12]/80 px-4 py-3 text-sm text-[#F5F7FF] placeholder-[#A0A9BA]/45 outline-none transition-all focus:border-[#00D9FF] focus:shadow-[0_0_0_3px_rgba(0,217,255,0.14)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9BA]">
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
                    className="w-full rounded-xl border border-white/10 bg-[#080B12]/80 px-4 py-3 text-sm text-[#F5F7FF] placeholder-[#A0A9BA]/45 outline-none transition-all focus:border-[#00D9FF] focus:shadow-[0_0_0_3px_rgba(0,217,255,0.14)]"
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9BA]">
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
                  className="w-full rounded-xl border border-white/10 bg-[#080B12]/80 px-4 py-3 text-sm text-[#F5F7FF] placeholder-[#A0A9BA]/45 outline-none transition-all focus:border-[#5B8CFF] focus:shadow-[0_0_0_3px_rgba(91,140,255,0.16)]"
                />
              </label>

              <label className="mt-5 block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A0A9BA]">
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
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080B12]/80 px-4 py-3 text-sm text-[#F5F7FF] placeholder-[#A0A9BA]/45 outline-none transition-all focus:border-[#9275FF] focus:shadow-[0_0_0_3px_rgba(146,117,255,0.16)]"
                />
              </label>

              {preparedNotice && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 p-3.5 text-xs text-[#F5F7FF]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span>
                    This static portfolio has no backend mail server—your default
                    email app was opened with a pre-filled draft to{' '}
                    <strong className="text-[#00D9FF]">
                      {PORTFOLIO_DATA.contact.email}
                    </strong>
                    .
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A0A9BA]">
                  No backend mail server configured — submits via{' '}
                  <span className="font-mono text-[#F5F7FF]">mailto:</span>
                </p>

                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B8CFF] via-[#3A9FFF] to-[#00D9FF] px-7 py-3.5 font-display text-sm font-semibold text-[#080B12] shadow-[0_0_28px_rgba(91,140,255,0.3)] transition-all hover:shadow-[0_0_40px_rgba(0,217,255,0.45)]"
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
