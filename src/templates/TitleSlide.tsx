import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import type { BadgeVariant } from '@/types';

export interface TitleSlideProps {
  /** Main headline — can be a string or JSX */
  title: ReactNode;
  /** Supporting description below the title */
  subtitle?: string;
  /** Pill badges rendered above the title */
  tags?: Array<{ text: string; variant?: BadgeVariant }>;
  /** Small meta line below subtitle (e.g. presenter name, date) */
  meta?: ReactNode;
  /** Tailwind gradient classes for the title text */
  gradient?: string;
}

/**
 * TitleSlide — full-screen hero slide for openers and section transitions.
 */
export function TitleSlide({
  title,
  subtitle,
  tags = [],
  meta,
  gradient = 'from-indigo-400 via-purple-400 to-cyan-400',
}: TitleSlideProps) {
  return (
    <div className="relative flex flex-col items-center justify-center text-center px-8 py-20 overflow-hidden min-h-[calc(100vh-var(--nav-height,60px))]">
      {/* Ambient orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-5xl w-full">
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center">
            {tags.map(t => (
              <Badge key={t.text} text={t.text} variant={t.variant ?? 'gray'} />
            ))}
          </div>
        )}

        <h1
          className={`text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r ${gradient} bg-clip-text text-transparent leading-[1.1]`}
        >
          {title}
        </h1>

        {subtitle && (
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {meta && (
          <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm text-slate-500">
            {meta}
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
    </div>
  );
}
