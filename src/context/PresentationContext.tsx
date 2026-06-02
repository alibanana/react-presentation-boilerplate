import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { SlideDefinition } from '@/types';

const LS_SLIDE_KEY = 'presentation-current-index';

interface PresentationContextType {
  slides: SlideDefinition[];
  currentIndex: number;
  containerRef: React.RefObject<HTMLDivElement>;
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
}

const PresentationContext = createContext<PresentationContextType | null>(null);

interface PresentationProviderProps {
  slides: SlideDefinition[];
  children: ReactNode;
}

export function PresentationProvider({ slides, children }: PresentationProviderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= slides.length) return;
      setCurrentIndex(index);
    },
    [slides.length],
  );

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  // Persist current slide to localStorage so Teleprompter tab stays in sync
  useEffect(() => {
    try { localStorage.setItem(LS_SLIDE_KEY, String(currentIndex)); } catch { /* noop */ }
  }, [currentIndex]);

  // Listen for changes made in other tabs (e.g. teleprompter navigating)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== LS_SLIDE_KEY || e.newValue === null) return;
      const i = parseInt(e.newValue, 10);
      if (!isNaN(i) && i >= 0 && i < slides.length) setCurrentIndex(i);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [slides.length]);

  // Reset scroll on slide change (only when containerRef is attached)
  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0 });
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      const container = containerRef.current;
      const scrollAmount = Math.round(window.innerHeight * 0.45);

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        container?.scrollBy({ top: -scrollAmount, behavior: 'smooth' });
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        container?.scrollBy({ top: scrollAmount, behavior: 'smooth' });
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); return; }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); return; }
      if (e.key === 'Home') { e.preventDefault(); goTo(0); return; }
      if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1); }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [next, prev, goTo, slides.length]);

  return (
    <PresentationContext.Provider
      value={{ slides, currentIndex, containerRef, goTo, next, prev }}
    >
      {children}
    </PresentationContext.Provider>
  );
}

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error('usePresentation must be used inside PresentationProvider');
  return ctx;
}
