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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn(align === 'center' ? 'max-w-2xl' : 'max-w-xl')}>
        {eyebrow && (
          <p
            className={cn(
              'mb-3 text-[11px] font-medium uppercase tracking-[0.22em]',
              light ? 'text-[#DFC2C0]' : 'text-[#85847D]'
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'font-serif text-3xl leading-[1.15] tracking-[-0.01em] sm:text-4xl lg:text-[2.75rem]',
            light ? 'text-[#F8F6F1]' : 'text-[#292B26]'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              'mt-4 text-sm leading-relaxed sm:text-[15px]',
              light ? 'text-[#F8F6F1]/80' : 'text-[#85847D]'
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
