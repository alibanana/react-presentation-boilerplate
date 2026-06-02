import { useCallback, useEffect, useRef, useState } from 'react';
import { usePresentation } from '@/context/PresentationContext';
import { SlidePreview } from '@/components/teleprompter/SlidePreview';
import { ScriptContent } from '@/components/teleprompter/ScriptContent';
import '@/styles/teleprompter.css';

const SIDEBAR_MIN = 180;
const SIDEBAR_MAX = 600;
const SIDEBAR_DEFAULT = 320;
const HEADER_H = 60;
const FOOTER_H = 72;

function getSavedSidebarWidth() {
  try {
    const v = localStorage.getItem('tp-sidebar-width');
    return v ? parseInt(v, 10) : SIDEBAR_DEFAULT;
  } catch {
    return SIDEBAR_DEFAULT;
  }
}

export function TeleprompterPage() {
  const { slides, currentIndex, goTo, next, prev } = usePresentation();
  const [sidebarWidth, setSidebarWidth] = useState(getSavedSidebarWidth);
  const [activeAnchorId, setActiveAnchorId] = useState<number | null>(null);
  const [isDraggingResizer, setIsDraggingResizer] = useState(false);
  const scriptContainerRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[currentIndex];
  const script = currentSlide?.script;
  const anchors = script?.anchors ?? [];
  const progress = slides.length > 1 ? (currentIndex / (slides.length - 1)) * 100 : 100;

  // Keyboard: ↑↓ scroll the script area; ←→ handled by PresentationContext
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      const container = scriptContainerRef.current;
      if (!container) return;
      const amt = Math.round(window.innerHeight * 0.45);
      if (e.key === 'ArrowUp')   { e.preventDefault(); container.scrollBy({ top: -amt, behavior: 'smooth' }); }
      if (e.key === 'ArrowDown') { e.preventDefault(); container.scrollBy({ top:  amt, behavior: 'smooth' }); }
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen?.();
      }
    };
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, []);

  // Reset script scroll + first anchor on slide change
  useEffect(() => {
    scriptContainerRef.current?.scrollTo({ top: 0 });
    setActiveAnchorId(anchors[0]?.id ?? null);
  }, [currentIndex, anchors]);

  // Scroll tracking → highlight active anchor in sidebar + preview
  useEffect(() => {
    const container = scriptContainerRef.current;
    if (!container || anchors.length === 0) return;

    const onScroll = () => {
      const breaks = Array.from(
        container.querySelectorAll<HTMLElement>('[data-anchor-id]'),
      );
      if (breaks.length === 0) return;
      const threshold = container.getBoundingClientRect().top + 120;
      let activeId = parseInt(breaks[0].dataset.anchorId!);
      for (const el of breaks) {
        if (el.getBoundingClientRect().top <= threshold) {
          activeId = parseInt(el.dataset.anchorId!);
        }
      }
      setActiveAnchorId(activeId);
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [currentIndex, anchors]);

  // Scroll script to a §N anchor
  const scrollToAnchor = useCallback((anchorId: number) => {
    const container = scriptContainerRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`[data-anchor-id="${anchorId}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveAnchorId(anchorId);
  }, []);

  // Drag-to-resize sidebar
  const handleResizerMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = sidebarWidth;
    setIsDraggingResizer(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMove = (ev: MouseEvent) => {
      const newW = Math.max(SIDEBAR_MIN, Math.min(SIDEBAR_MAX, startW + ev.clientX - startX));
      setSidebarWidth(newW);
    };
    const onUp = (ev: MouseEvent) => {
      const finalW = Math.max(SIDEBAR_MIN, Math.min(SIDEBAR_MAX, startW + ev.clientX - startX));
      try { localStorage.setItem('tp-sidebar-width', String(finalW)); } catch { /* noop */ }
      setIsDraggingResizer(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [sidebarWidth]);

  return (
    <div style={{ background: 'var(--tp-bg)', color: 'var(--tp-text)', height: '100vh', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>

      {/* ── Header ───────────────────────────────────────────────── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: HEADER_H,
        background: 'var(--tp-surface)',
        borderBottom: '1px solid var(--tp-border)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Progress bar */}
        <div style={{ width: '100%', height: 3, background: 'var(--tp-border)', flexShrink: 0 }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--tp-accent), #a78bfa)',
            width: `${progress}%`,
            transition: 'width 0.35s ease',
          }} />
        </div>
        {/* Title row */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', gap: 12, minWidth: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--tp-accent)', whiteSpace: 'nowrap', minWidth: 90 }}>
            SLIDE {currentIndex + 1} / {slides.length}
          </span>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--tp-text)', textAlign: 'center', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
            {currentSlide?.title}
          </span>
          <span style={{ fontSize: 12, color: 'var(--tp-text-muted)', whiteSpace: 'nowrap', minWidth: 90, textAlign: 'right', fontStyle: 'italic' }}>
            {script?.duration ?? ''}
          </span>
        </div>
      </header>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <div style={{
        position: 'fixed',
        top: HEADER_H,
        bottom: FOOTER_H,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'row',
        overflow: 'hidden',
      }}>
        {/* Sidebar */}
        <aside style={{
          width: sidebarWidth,
          flexShrink: 0,
          borderRight: '1px solid var(--tp-border)',
          background: 'var(--tp-surface)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {/* Mini slide preview */}
          <SlidePreview
            sidebarWidth={sidebarWidth}
            anchors={anchors}
            activeAnchorId={activeAnchorId}
            onAnchorClick={scrollToAnchor}
          />

          {/* Section / anchor list */}
          <div style={{
            padding: '10px 16px 6px',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--tp-text-dim)',
            borderBottom: '1px solid var(--tp-border)',
            flexShrink: 0,
          }}>
            Slide Sections
          </div>
          <div
            className="tp-scrollbar"
            style={{ flex: 1, overflowY: 'auto', padding: '6px 0 8px' }}
          >
            {anchors.length === 0 ? (
              <p style={{ padding: '14px 16px', fontSize: 12, color: 'var(--tp-text-dim)', fontStyle: 'italic' }}>
                No sections defined
              </p>
            ) : (
              anchors.map(anchor => (
                <button
                  key={anchor.id}
                  className={`tp-section-item${activeAnchorId === anchor.id ? ' active' : ''}`}
                  onClick={() => scrollToAnchor(anchor.id)}
                >
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 20, height: 20, borderRadius: '50%',
                    background: activeAnchorId === anchor.id ? 'var(--tp-accent)' : 'var(--tp-border)',
                    color: activeAnchorId === anchor.id ? '#fff' : 'var(--tp-text-muted)',
                    fontSize: 10, fontWeight: 700, flexShrink: 0,
                    transition: 'background 0.15s, color 0.15s',
                  }}>
                    {anchor.id}
                  </span>
                  <span>{anchor.label}</span>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Drag-to-resize handle */}
        <div
          className={`tp-resizer${isDraggingResizer ? ' dragging' : ''}`}
          onMouseDown={handleResizerMouseDown}
          onDoubleClick={() => {
            setSidebarWidth(SIDEBAR_DEFAULT);
            try { localStorage.setItem('tp-sidebar-width', String(SIDEBAR_DEFAULT)); } catch { /* noop */ }
          }}
          title="Drag to resize · Double-click to reset"
        />

        {/* Script content */}
        <main
          ref={scriptContainerRef}
          className="tp-scrollbar"
          style={{ flex: 1, overflowY: 'auto', padding: '52px 40px 56px', minWidth: 0 }}
        >
          {script ? (
            <div className="tp-script-enter" key={currentIndex}>
              <ScriptContent
                script={script}
                slideNumber={currentIndex + 1}
                totalSlides={slides.length}
                slideTitle={currentSlide?.title ?? ''}
              />
            </div>
          ) : (
            <div style={{ maxWidth: 740, margin: '0 auto', paddingTop: 60, textAlign: 'center' }}>
              <p style={{ fontSize: 18, color: 'var(--tp-text-dim)', fontStyle: 'italic' }}>
                No script defined for this slide.
              </p>
              <p style={{ fontSize: 13, color: 'var(--tp-text-dim)', marginTop: 12 }}>
                Add a <code style={{ background: 'var(--tp-border)', padding: '2px 6px', borderRadius: 4 }}>script</code> property to this slide's definition in{' '}
                <code style={{ background: 'var(--tp-border)', padding: '2px 6px', borderRadius: 4 }}>src/slides/index.ts</code>.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: FOOTER_H,
        background: 'var(--tp-surface)',
        borderTop: '1px solid var(--tp-border)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 5, padding: '0 20px', zIndex: 200,
      }}>
        {/* Prev / dots / next */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button className="tp-btn" onClick={prev} disabled={currentIndex === 0} aria-label="Previous slide">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>Previous</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: 6, height: 6, borderRadius: '50%', border: 'none',
                  background: i === currentIndex ? 'var(--tp-accent)' : 'var(--tp-border)',
                  transform: i === currentIndex ? 'scale(1.4)' : 'scale(1)',
                  cursor: 'pointer', padding: 0,
                  transition: 'background 0.2s, transform 0.2s',
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button className="tp-btn" onClick={next} disabled={currentIndex === slides.length - 1} aria-label="Next slide">
            <span>Next</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Keyboard hints */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--tp-text-dim)' }}>
          {(['←', '→'] as const).map(k => <Kbd key={k}>{k}</Kbd>)}
          <span style={{ color: 'var(--tp-text-dim)' }}>slide</span>
          <span style={{ margin: '0 4px', color: 'var(--tp-text-dim)' }}>·</span>
          {(['↑', '↓'] as const).map(k => <Kbd key={k}>{k}</Kbd>)}
          <span style={{ color: 'var(--tp-text-dim)' }}>scroll</span>
          <span style={{ margin: '0 4px', color: 'var(--tp-text-dim)' }}>·</span>
          <Kbd>F</Kbd>
          <span style={{ color: 'var(--tp-text-dim)' }}>fullscreen</span>
        </div>
      </footer>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      minWidth: 20, height: 18, padding: '0 4px',
      background: 'var(--tp-border)', borderRadius: 4,
      fontSize: 10, fontWeight: 600, color: 'var(--tp-text-muted)',
    }}>
      {children}
    </span>
  );
}
