import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import type { BadgeVariant } from '@/types';

export interface ContentSection {
  /** Label shown in the divider between sections */
  label: string;
  /** Any React content */
  content: ReactNode;
}

export interface ContentSlideProps {
  /** Main slide title */
  title: string;
  /** Subtitle shown in the full-screen intro */
  subtitle?: string;
  /** Large emoji shown above the title */
  icon?: string;
  /** Pill badges rendered below the icon */
  tags?: Array<{ text: string; variant?: BadgeVariant }>;
  /** Tailwind gradient classes for the title text */
  gradient?: string;
  /** Scrollable sections that appear below the intro */
  sections?: ContentSection[];
}

/**
 * ContentSlide — a full-screen intro viewport followed by scrollable sections.
 * Use this for slides that need to present detailed information.
 */
export function ContentSlide({
  title,
  subtitle,
  icon,
  tags = [],
  gradient = 'from-indigo-400 to-purple-400',
  sections = [],
}: ContentSlideProps) {
  return (
    <>
      {/* ── Intro section (fills viewport) ───────────────────── */}
      <div
        className="relative flex flex-col items-center justify-center text-center px-8 py-20 min-h-[calc(100vh-var(--nav-height,60px))] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 120% 80% at 50% 0%, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      >
        <div className="orb orb-1" style={{ opacity: 0.4 }} />
        <div className="orb orb-2" style={{ opacity: 0.3 }} />
        <div className="grid-overlay" />

        <div className="relative z-10 flex flex-col items-center gap-5 max-w-4xl w-full">
          {icon && <div className="text-6xl mb-2">{icon}</div>}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center">
              {tags.map(t => (
                <Badge key={t.text} text={t.text} variant={t.variant ?? 'gray'} />
              ))}
            </div>
          )}

          <h1
            className={`text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r ${gradient} bg-clip-text text-transparent leading-tight`}
          >
            {title}
          </h1>

          {subtitle && (
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {sections.length > 0 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 z-10">
            <span className="text-xs tracking-widest uppercase">Scroll for details</span>
            <svg
              className="w-5 h-5 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* ── Scrollable sections ───────────────────────────────── */}
      {sections.map((section, i) => (
        <div
          key={i}
          className="content-section relative px-8 md:px-16 py-20 min-h-screen"
          style={{
            background: 'var(--bg-primary)',
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          {/* Section label */}
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 px-4 py-1.5 rounded-full border border-white/10 bg-white/5">
              {section.label}
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>

          <div className="max-w-5xl mx-auto">{section.content}</div>

          {/* Scroll hint between sections */}
          {i < sections.length - 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
              <span className="text-xs tracking-widest uppercase">More below</span>
              <svg
                className="w-5 h-5 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
