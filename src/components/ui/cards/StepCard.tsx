import type { ReactNode } from 'react';

interface StepCardProps {
  number: number;
  title: string;
  content: ReactNode;
  accentColor?: string;
}

export function StepCard({
  number,
  title,
  content,
  accentColor = 'bg-indigo-500',
}: StepCardProps) {
  return (
    <div className="flex gap-5">
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full ${accentColor} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
      >
        {number}
      </div>
      <div className="flex-1 pt-1">
        <h4 className="font-semibold text-white mb-2">{title}</h4>
        <div className="text-slate-400 text-sm leading-relaxed">{content}</div>
      </div>
    </div>
  );
}
