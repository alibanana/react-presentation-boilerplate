import { Badge } from '@/components/ui/Badge';
import type { BadgeVariant } from '@/types';

export interface DemoSlideProps {
  /** Main title */
  title: string;
  /** Supporting description */
  subtitle?: string;
  /** Large emoji above the title */
  icon?: string;
  /** Badge label (e.g. "Live Demo") */
  tag?: string;
  /** Badge color variant */
  tagVariant?: BadgeVariant;
  /** Tailwind gradient classes for the title text */
  gradient?: string;
  /** Optional numbered steps shown below the subtitle */
  steps?: string[];
}

/**
 * DemoSlide — atmospheric full-screen slide for live demo breaks.
 * Darker than TitleSlide to signal a context switch.
 */
export function DemoSlide({
  title,
  subtitle,
  icon = '🖥️',
  tag = 'Demo',
  tagVariant = 'cyan',
  gradient = 'from-cyan-400 to-emerald-400',
  steps = [],
}: DemoSlideProps) {
  return (
    <div
      className="relative flex flex-col items-center justify-center text-center px-8 py-20 min-h-[calc(100vh-var(--nav-height,60px))] overflow-hidden"
      style={{ background: '#090912' }}
    >
      {/* Grid overlay (subtle) */}
      <div className="grid-overlay" style={{ opacity: 0.08 }} />

      {/* Single accent orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ filter: 'blur(120px)', background: 'rgba(6,182,212,0.1)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
        <div className="text-6xl">{icon}</div>

        <Badge text={tag} variant={tagVariant} />

        <h1
          className={`text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r ${gradient} bg-clip-text text-transparent leading-tight`}
        >
          {title}
        </h1>

        {subtitle && (
          <p className="text-lg text-slate-500 max-w-xl leading-relaxed">{subtitle}</p>
        )}

        {steps.length > 0 && (
          <div className="mt-4 flex flex-col gap-3 text-left w-full max-w-md">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-4 text-slate-400 text-sm">
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-cyan-400"
                  style={{ border: '1px solid rgba(6,182,212,0.3)' }}
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-cyan-500/20 rounded-tl-xl" />
      <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-cyan-500/20 rounded-tr-xl" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-cyan-500/20 rounded-bl-xl" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-cyan-500/20 rounded-br-xl" />
    </div>
  );
}
