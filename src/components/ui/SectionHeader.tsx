import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  indexNumber: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  indexNumber,
  heading,
  description,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D9FF] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="inline-flex h-6 items-center rounded-full border border-[#5B8CFF]/35 bg-[#5B8CFF]/10 px-2.5 text-[11px] text-[#5B8CFF]">
          {indexNumber}
        </span>
        <span className="h-px w-6 bg-gradient-to-r from-[#5B8CFF] to-[#00D9FF]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
        {heading}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A0A9BA] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};
