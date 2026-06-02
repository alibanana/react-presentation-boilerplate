import { ContentSlide } from '@/templates/ContentSlide';
import { ModelCard, InfoTable } from '@/components/ui';

/**
 * Slide 4 — ModelCard + InfoTable showcase
 */
export function Slide04Models() {
  const cardsContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <ModelCard
        name="Vendor Opus"
        modelId="vendor-opus-4"
        tier="Most Capable"
        tierVariant="purple"
        description="The most intelligent model in the lineup. Best for complex reasoning, long-horizon tasks, and deep multi-step analysis."
        useCases={[
          'Complex multi-step workflows',
          'Long-form content & research',
          'Advanced coding & refactoring',
          'Document analysis (100+ pages)',
        ]}
        gradient="from-purple-500 to-indigo-500"
      />
      <ModelCard
        name="Vendor Sonnet"
        modelId="vendor-sonnet-4"
        tier="Balanced"
        tierVariant="primary"
        description="Strong reasoning meets real-time responsiveness. Great for everyday coding, writing, and interactive applications."
        useCases={[
          'Everyday coding assistance',
          'Writing & content generation',
          'Data analysis',
          'Vision & computer-use tasks',
        ]}
        gradient="from-indigo-500 to-cyan-500"
      />
      <ModelCard
        name="Vendor Haiku"
        modelId="vendor-haiku-4"
        tier="Fast & Light"
        tierVariant="green"
        description="Built for speed and high-volume use. Ideal for latency-sensitive applications processing thousands of requests."
        useCases={[
          'Classification & extraction',
          'Content moderation',
          'Customer service routing',
          'High-volume API workloads',
        ]}
        gradient="from-emerald-500 to-teal-500"
      />
    </div>
  );

  const tableContent = (
    <InfoTable
      headers={['Need', 'Recommended', 'Why']}
      rows={[
        ['Maximum capability & long tasks', 'Opus', 'Highest intelligence, best reasoning depth'],
        ['Interactive coding & analysis',   'Sonnet', 'Fast, accurate, great for daily use'],
        ['Speed & cost-efficiency at scale', 'Haiku', 'Cheapest per token, still capable'],
      ]}
    />
  );

  return (
    <ContentSlide
      title="ModelCard Component"
      subtitle="Use ModelCard to compare AI model tiers, API plans, or any product with a name, version, and feature list"
      icon="🤖"
      tags={[{ text: 'ModelCard' }, { text: 'InfoTable' }]}
      gradient="from-purple-400 to-indigo-400"
      sections={[
        { label: 'Example: Model Comparison', content: cardsContent },
        { label: 'Selection Guide',           content: tableContent },
      ]}
    />
  );
}
