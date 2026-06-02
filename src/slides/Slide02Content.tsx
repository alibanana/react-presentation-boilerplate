import { ContentSlide } from '@/templates/ContentSlide';
import { FeatureCard, StepCard, InfoTable } from '@/components/ui';
import { CodeBlock } from '@/components/ui/CodeBlock';

/**
 * Slide 2 — Content slide
 *
 * Demonstrates: ContentSlide template, FeatureCard, StepCard, InfoTable, CodeBlock.
 * Replace sections with your own content.
 */
export function Slide02Content() {
  const overviewSection = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <FeatureCard
        icon="🎯"
        title="TitleSlide"
        description="Full-screen hero slide for openers and section transitions. Supports gradient text, tag badges, subtitle, and meta info."
        accentColor="border-indigo-500/30"
      />
      <FeatureCard
        icon="📄"
        title="ContentSlide"
        description="Scrollable slide with a full-viewport intro and multiple stacked content sections — perfect for detailed topics."
        accentColor="border-purple-500/30"
      />
      <FeatureCard
        icon="🖥️"
        title="DemoSlide"
        description="Atmospheric demo-break slide with corner decorations and optional numbered step list to guide a live walkthrough."
        accentColor="border-cyan-500/30"
      />
    </div>
  );

  const gettingStartedSection = (
    <div className="space-y-8">
      <StepCard
        number={1}
        title="Create your slide component"
        content={
          <CodeBlock
            code={`// src/slides/MySlide.tsx
import { TitleSlide } from '@/templates/TitleSlide';

export function MySlide() {
  return (
    <TitleSlide
      title="My Slide"
      subtitle="Hello, world!"
      tags={[{ text: 'Example' }]}
    />
  );
}`}
            language="tsx"
            title="slides/MySlide.tsx"
          />
        }
      />
      <StepCard
        number={2}
        title="Register it in the slide list"
        content={
          <CodeBlock
            code={`// src/slides/index.ts
import { MySlide } from './MySlide';

export const slides: SlideDefinition[] = [
  // ...existing slides
  { id: 'my-slide', title: 'My Slide', component: MySlide },
];`}
            language="tsx"
            title="slides/index.ts"
          />
        }
      />
      <StepCard
        number={3}
        title="Navigate with keyboard or nav bar"
        content="Use ← / → arrows to move between slides, ↑ / ↓ to scroll within a ContentSlide, Home / End to jump to the first or last slide."
      />
    </div>
  );

  const componentsSection = (
    <InfoTable
      headers={['Component', 'Import from', 'Purpose']}
      rows={[
        ['Badge', '@/components/ui', 'Color-coded pill tag'],
        ['CodeBlock', '@/components/ui/CodeBlock', 'Syntax-highlighted code with copy button'],
        ['FeatureCard', '@/components/ui', 'Icon + title + description card'],
        ['ModelCard', '@/components/ui', 'API model card with gradient bar + use-cases'],
        ['StepCard', '@/components/ui', 'Numbered step with rich content'],
        ['InfoTable', '@/components/ui', 'Styled dark table'],
        ['ProviderCard', '@/components/ui', 'Pricing / provider card'],
      ]}
    />
  );

  return (
    <ContentSlide
      title="Boilerplate Features"
      subtitle="Everything you need to build beautiful, scrollable presentations with React + Tailwind CSS"
      icon="✨"
      tags={[
        { text: 'Templates' },
        { text: 'Components' },
        { text: 'Navigation' },
      ]}
      gradient="from-indigo-400 to-purple-400"
      sections={[
        { label: 'Slide Templates', content: overviewSection },
        { label: 'Getting Started', content: gettingStartedSection },
        { label: 'UI Component Reference', content: componentsSection },
      ]}
    />
  );
}
