import { usePresentation } from '@/context/PresentationContext';

export function SlideContainer() {
  const { slides, currentIndex, containerRef } = usePresentation();
  const CurrentSlide = slides[currentIndex]?.component;

  return (
    <div
      id="slide-container"
      ref={containerRef}
      className="slide-container"
      role="main"
      aria-label="Presentation slides"
    >
      {/*
        key={currentIndex} forces React to unmount/remount on every navigation,
        re-triggering the slide-enter CSS animation and fixing the initial-render
        blank issue that exists in the HTML version.
      */}
      <div key={currentIndex} className="slide-enter">
        {CurrentSlide && <CurrentSlide />}
      </div>
    </div>
  );
}
