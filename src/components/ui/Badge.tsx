import type { BadgeVariant } from '@/types';

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  purple:  'bg-purple-500/20 text-purple-300 border-purple-500/30',
  cyan:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  green:   'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  amber:   'bg-amber-500/20 text-amber-300 border-amber-500/30',
  orange:  'bg-orange-500/20 text-orange-300 border-orange-500/30',
  red:     'bg-red-500/20 text-red-300 border-red-500/30',
  gray:    'bg-slate-500/20 text-slate-300 border-slate-500/30',
};

interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
}

export function Badge({ text, variant = 'primary' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${variantClasses[variant]}`}
    >
      {text}
    </span>
  );
}
