import { usePresentation } from '@/context/PresentationContext';
import type { TeleprompterAnchor } from '@/types';

/** Native design dimensions the slides are built for */
const NATIVE_W = 1280;
const NATIVE_H = 720;

interface SlidePreviewProps {
  sidebarWidth: number;
  anchors: TeleprompterAnchor[];
  activeAnchorId: number | null;
  onAnchorClick: (id: number) => void;
}

export function SlidePreview({
  sidebarWidth,
  anchors,
  activeAnchorId,
  onAnchorClick,
}: SlidePreviewProps) {
  const { slides, currentIndex } = usePresentation();
  const CurrentSlide = slides[currentIndex]?.component;

  const scale = sidebarWidth / NATIVE_W;
  const previewH = Math.round(NATIVE_H * scale);

  return (
    <div
      style={{
        width: sidebarWidth,
        height: previewH,
        position: 'relative',
        overflow: 'hidden',
        background: '#0d0d1a',
        flexShrink: 0,
        borderBottom: '1px solid var(--tp-border)',
      }}
    >
      {/* Scaled slide render — pointer-events off so it can't be interacted with */}
      <div
        style={{
          width: NATIVE_W,
          height: NATIVE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {CurrentSlide && <CurrentSlide />}
      </div>

      {/* Numbered anchor dots overlaid on the preview */}
      {anchors.map(anchor => {
        const isActive = activeAnchorId === anchor.id;
        return (
          <button
            key={anchor.id}
            onClick={() => onAnchorClick(anchor.id)}
            title={`${anchor.id}. ${anchor.label}`}
            style={{
              position: 'absolute',
              left: `${anchor.x}%`,
              top: `${anchor.y}%`,
              transform: `translate(-50%, -50%) scale(${isActive ? 1.35 : 1})`,
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: isActive ? 'var(--tp-gold)' : 'var(--tp-accent)',
              border: '2px solid rgba(255,255,255,0.85)',
              color: '#fff',
              fontSize: 10,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isActive
                ? '0 0 0 3px var(--tp-gold-glow), 0 4px 12px rgba(0,0,0,0.5)'
                : '0 2px 10px rgba(0,0,0,0.5)',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'background 0.25s, transform 0.25s, box-shadow 0.25s',
              padding: 0,
            }}
          >
            {anchor.id}
          </button>
        );
      })}
    </div>
  );
}
