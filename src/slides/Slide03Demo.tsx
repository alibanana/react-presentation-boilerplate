import { DemoSlide } from '@/templates/DemoSlide';

/**
 * Slide 3 — Demo break slide
 *
 * Replace the props below with your demo's details.
 */
export function Slide03Demo() {
  return (
    <DemoSlide
      title="Live Demo"
      subtitle="Walk through your demonstration here — switch to your terminal or browser window"
      icon="🚀"
      tag="Live Demo"
      tagVariant="cyan"
      gradient="from-cyan-400 to-emerald-400"
      steps={[
        'Open your project in the terminal',
        'Run the development server',
        'Show the key feature in action',
        'Highlight the result or output',
      ]}
    />
  );
}
