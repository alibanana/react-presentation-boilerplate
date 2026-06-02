import type { ReactNode } from 'react';
import { usePresentation } from '@/context/PresentationContext';

export function NavBar() {
  const { slides, currentIndex, goTo, next, prev } = usePresentation();
  const progress =
    slides.length > 1 ? (currentIndex / (slides.length - 1)) * 100 : 100;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex items-center justify-between px-5 gap-4 z-50"
      style={{
        height: 'var(--nav-height)',
        background: 'rgba(13, 13, 26, 0.92)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.07)',
      }}
      aria-label="Slide navigation"
    >
      {/* Progress bar */}
      <div
        className="absolute left-0 right-0"
        style={{ top: '-2px', height: '2px', background: 'rgba(255,255,255,0.06)' }}
      >
        <div
          className="h-full rounded-r-full"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)',
            transition: 'width 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* Left: prev + counter — flex-1 so it balances the right side */}
      <div className="flex items-center gap-3 flex-1">
        <button
          className="nav-btn"
          onClick={prev}
          disabled={currentIndex === 0}
          aria-label="Previous slide"
          title="Previous (← Arrow)"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span className="tabular-nums text-slate-500 text-sm font-semibold select-none">
          {currentIndex + 1} / {slides.length}
        </span>
      </div>

      {/* Center: dots + title — no flex-1, so it only takes its natural width and stays centered */}
      <div className="flex flex-col items-center gap-1.5 min-w-0">
        <div
          className="slide-dots flex items-center gap-1.5 flex-wrap justify-center"
          aria-label="Slide navigation dots"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => goTo(i)}
              title={slide.title}
              aria-label={`Go to slide ${i + 1}: ${slide.title}`}
              className="p-0 border-none cursor-pointer rounded-full transition-all duration-200"
              style={{
                width: '6px',
                height: '6px',
                background: i === currentIndex ? 'var(--color-primary)' : 'rgba(255,255,255,0.2)',
                transform: i === currentIndex ? 'scale(1.4)' : 'scale(1)',
                boxShadow: i === currentIndex ? '0 0 8px rgba(99,102,241,0.6)' : 'none',
              }}
            />
          ))}
        </div>
        <span className="text-xs text-slate-600 truncate max-w-[200px] select-none">
          {slides[currentIndex]?.title}
        </span>
      </div>

      {/* Right: keyboard hints + next — flex-1 + justify-end to mirror the left */}
      <div className="flex items-center gap-3 flex-1 justify-end">
        <div className="hidden md:flex items-center gap-1 text-slate-600 select-none">
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>
          <span className="text-xs">slides</span>
          <span className="text-slate-700 mx-1">·</span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          <span className="text-xs">scroll</span>
        </div>

        <button
          className="nav-btn"
          onClick={next}
          disabled={currentIndex === slides.length - 1}
          aria-label="Next slide"
          title="Next (→ Arrow)"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center px-[5px] py-px rounded text-[10px] font-mono"
      style={{ border: '1px solid #334155', color: '#475569', background: 'rgba(255,255,255,0.03)' }}
    >
      {children}
    </span>
  );
}
