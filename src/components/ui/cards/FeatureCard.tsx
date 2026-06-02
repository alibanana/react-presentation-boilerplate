import { Badge } from '../Badge';
import type { BadgeVariant } from '@/types';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  badges?: Array<{ text: string; variant?: BadgeVariant }>;
  accentColor?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  badges = [],
  accentColor = 'border-indigo-500/30',
}: FeatureCardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 border ${accentColor} hover:scale-[1.02] transition-transform duration-200 flex flex-col gap-3`}
    >
      <div className="text-3xl">{icon}</div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      {badges.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-1">
          {badges.map(b => (
            <Badge key={b.text} text={b.text} variant={b.variant} />
          ))}
        </div>
      )}
    </div>
  );
}
