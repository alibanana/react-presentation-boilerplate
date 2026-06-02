import { Badge } from '../Badge';
import type { BadgeVariant } from '@/types';

interface ModelCardProps {
  name: string;
  modelId: string;
  tier: string;
  tierVariant?: BadgeVariant;
  description: string;
  useCases?: string[];
  gradient?: string;
}

export function ModelCard({
  name,
  modelId,
  tier,
  tierVariant = 'primary',
  description,
  useCases = [],
  gradient = 'from-indigo-500 to-purple-500',
}: ModelCardProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-200">
      <div className={`h-1.5 bg-gradient-to-r ${gradient}`} />
      <div className="p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{name}</h3>
            <code className="text-xs text-slate-500 font-mono mt-1 block">{modelId}</code>
          </div>
          <Badge text={tier} variant={tierVariant} />
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
        {useCases.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Best For
            </p>
            <ul className="space-y-1">
              {useCases.map(u => (
                <li key={u} className="flex items-center gap-2 text-sm text-slate-300">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${gradient} flex-shrink-0`}
                  />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
