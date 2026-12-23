import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../../utils/format';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className={cn(align === 'center' ? 'max-w-2xl' : 'max-w-xl')}>
        {eyebrow && (
          <p
            className={cn(
              'mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]',
              light ? 'text-white/75' : 'text-[#666666]'
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl',
            light ? 'text-white' : 'text-black'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              'mt-2 text-[13px] leading-relaxed sm:text-[14px]',
              light ? 'text-white/80' : 'text-[#666666]'
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
