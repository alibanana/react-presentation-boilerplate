import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const langLabels: Record<string, string> = {
  bash:       'Bash',
  shell:      'Shell',
  powershell: 'PowerShell',
  yaml:       'YAML',
  json:       'JSON',
  javascript: 'JavaScript',
  js:         'JavaScript',
  typescript: 'TypeScript',
  ts:         'TypeScript',
  tsx:        'TSX',
  jsx:        'JSX',
  text:       'Text',
  markdown:   'Markdown',
};

const langColors: Record<string, string> = {
  bash:       'text-green-400',
  shell:      'text-green-400',
  powershell: 'text-blue-400',
  yaml:       'text-amber-400',
  json:       'text-cyan-400',
  javascript: 'text-yellow-400',
  js:         'text-yellow-400',
  typescript: 'text-blue-400',
  ts:         'text-blue-400',
  tsx:        'text-blue-400',
  jsx:        'text-yellow-400',
  text:       'text-slate-400',
  markdown:   'text-purple-400',
};

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language = 'bash', title = '' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const label = langLabels[language] ?? language.toUpperCase();
  const labelColor = langColors[language] ?? 'text-slate-400';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block rounded-xl overflow-hidden border border-white/10 my-4">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e1e2e] border-b border-white/10">
        <div className="flex items-center gap-3">
          {/* macOS-style dots */}
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-amber-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          {title && <span className="text-slate-400 text-sm">{title}</span>}
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-mono font-semibold ${labelColor}`}>{label}</span>
          <button
            onClick={handleCopy}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer bg-transparent border-none"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={tomorrow}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: '#141420',
          padding: '1rem',
          fontSize: '13px',
          lineHeight: '1.7',
          overflowX: 'auto',
        }}
        PreTag="div"
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
