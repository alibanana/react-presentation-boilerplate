import { TitleSlide } from '@/templates/TitleSlide';

/**
 * Slide 1 — Title / opener
 *
 * Replace the props below with your presentation's details.
 */
export function Slide01Title() {
  return (
    <TitleSlide
      title="Your Presentation Title"
      subtitle="A short, compelling description of what this presentation is about — keep it to two lines for maximum impact"
      tags={[
        { text: 'Topic' },
        { text: 'Subtopic' },
        { text: '2026' },
      ]}
      gradient="from-indigo-400 via-purple-400 to-cyan-400"
      meta={<span>Month Year · Your Name</span>}
    />
  );
}
