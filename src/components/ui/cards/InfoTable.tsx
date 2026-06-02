import type { ReactNode } from 'react';

interface InfoTableProps {
  headers: string[];
  rows: (string | ReactNode)[][];
}

export function InfoTable({ headers, rows }: InfoTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 my-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-white/5 border-b border-white/10">
            {headers.map(h => (
              <th
                key={h}
                className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.map((row, ri) => (
            <tr key={ri} className="hover:bg-white/5 transition-colors">
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 ${ci === 0 ? 'text-slate-200 font-medium' : 'text-slate-400'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
