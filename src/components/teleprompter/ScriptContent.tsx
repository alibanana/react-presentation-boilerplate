import type { SlideScript } from '@/types';

interface ScriptContentProps {
  script: SlideScript;
  slideNumber: number;
  totalSlides: number;
  slideTitle: string;
}

type ParsedLine =
  | { type: 'divider' }
  | { type: 'section'; num: string; label: string }
  | { type: 'cue'; text: string }
  | { type: 'paragraph'; text: string };

function parseLine(line: string): ParsedLine | null {
  const t = line.trim();
  if (!t) return null;
  if (t === '---') return { type: 'divider' };
  const sectionMatch = t.match(/^§(\d+)\s+(.+)$/);
  if (sectionMatch) return { type: 'section', num: sectionMatch[1], label: sectionMatch[2] };
  if (t.startsWith('[') && t.endsWith(']')) return { type: 'cue', text: t };
  return { type: 'paragraph', text: t };
}

export function ScriptContent({
  script,
  slideNumber,
  totalSlides,
  slideTitle,
}: ScriptContentProps) {
  return (
    <div style={{ maxWidth: 740, margin: '0 auto' }}>
      {/* Slide header */}
      <div style={{
        marginBottom: 44,
        paddingBottom: 28,
        borderBottom: '1px solid var(--tp-border)',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-block',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--tp-accent)',
          background: 'var(--tp-accent-glow)',
          border: '1px solid var(--tp-accent-border)',
          padding: '4px 12px',
          borderRadius: 20,
          marginBottom: 14,
        }}>
          Slide {slideNumber} of {totalSlides}
        </div>
        <h2 style={{
          fontSize: 26,
          fontWeight: 700,
          color: 'var(--tp-text)',
          lineHeight: 1.3,
          marginBottom: 8,
        }}>
          {slideTitle}
        </h2>
        {script.duration && (
          <div style={{ fontSize: 13, color: 'var(--tp-text-muted)', fontStyle: 'italic' }}>
            ⏱ Est: {script.duration}
          </div>
        )}
      </div>

      {/* Script body */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {script.paragraphs.map((line, i) => {
          const parsed = parseLine(line);
          if (!parsed) return null;

          if (parsed.type === 'divider') {
            return (
              <hr key={i} style={{
                border: 'none',
                borderTop: '1px solid var(--tp-border)',
                margin: '32px 0',
              }} />
            );
          }

          if (parsed.type === 'section') {
            return (
              <div
                key={i}
                data-anchor-id={parsed.num}
                style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '40px 0 30px' }}
              >
                <span style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 26, height: 26, borderRadius: '50%',
                  background: 'var(--tp-accent)', color: '#fff',
                  fontSize: 12, fontWeight: 800, flexShrink: 0,
                  boxShadow: '0 0 0 4px var(--tp-accent-glow)',
                }}>
                  {parsed.num}
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: 'var(--tp-accent)', whiteSpace: 'nowrap',
                }}>
                  {parsed.label}
                </span>
                <span style={{
                  flex: 1, height: 1,
                  background: 'linear-gradient(to right, var(--tp-accent-border), transparent)',
                }} />
              </div>
            );
          }

          if (parsed.type === 'cue') {
            return (
              <p key={i} style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 13, fontWeight: 500, fontStyle: 'italic',
                color: 'var(--tp-cue)',
                background: 'var(--tp-cue-bg)',
                borderLeft: '3px solid var(--tp-cue)',
                padding: '9px 16px',
                borderRadius: '0 6px 6px 0',
                marginBottom: 22,
              }}>
                {parsed.text}
              </p>
            );
          }

          return (
            <p key={i} style={{
              fontFamily: '"Source Serif 4", Georgia, serif',
              fontSize: 23, lineHeight: 1.9,
              color: 'var(--tp-text)',
              marginBottom: 26,
            }}>
              {parsed.text}
            </p>
          );
        })}
      </div>

      {/* End-of-slide padding */}
      <div style={{ height: 80 }} />
    </div>
  );
}
