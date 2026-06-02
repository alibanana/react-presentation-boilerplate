import { Badge } from '../Badge';

interface ProviderCardProps {
  logo: string;
  name: string;
  description: string;
  plan: string;
  price: string;
  highlight?: boolean;
}

export function ProviderCard({
  logo,
  name,
  description,
  plan,
  price,
  highlight = false,
}: ProviderCardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-5 border flex flex-col gap-3 ${
        highlight ? 'border-indigo-500/50 ring-1 ring-indigo-500/20' : 'border-white/10'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{logo}</span>
          <span className="font-semibold text-white">{name}</span>
        </div>
        {highlight && <Badge text="Featured" variant="primary" />}
      </div>
      <p className="text-slate-400 text-xs leading-relaxed">{description}</p>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/10">
        <span className="text-xs text-slate-500">{plan}</span>
        <span className="text-sm font-semibold text-white">{price}</span>
      </div>
    </div>
  );
}
