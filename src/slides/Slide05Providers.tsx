import { ContentSlide } from '@/templates/ContentSlide';
import { ProviderCard } from '@/components/ui';
import { StepCard } from '@/components/ui/cards/StepCard';
import { Badge } from '@/components/ui/Badge';

/**
 * Slide 5 — ProviderCard + StepCard + Badge showcase
 */
export function Slide05Providers() {
  const providersContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <ProviderCard
        logo="🤖"
        name="Direct API"
        description="Direct access to the full model family. Best for production apps needing maximum reliability and the latest models."
        plan="Pay-as-you-go"
        price="From $3 / 1M tokens"
        highlight
      />
      <ProviderCard
        logo="☁️"
        name="Cloud Provider"
        description="Managed deployment with enterprise SLAs, data residency controls, and integrated billing through your cloud account."
        plan="Enterprise"
        price="Custom pricing"
      />
      <ProviderCard
        logo="🖥️"
        name="Self-hosted"
        description="Run open-source models locally with tools like Ollama. Zero cost, complete data privacy, works fully offline."
        plan="Open-source"
        price="Free"
      />
    </div>
  );

  const badgesContent = (
    <div className="space-y-6">
      <p className="text-slate-400 text-sm mb-4">
        Use <code>Badge</code> to label categories, statuses, tiers, or any short tag:
      </p>
      <div className="flex flex-wrap gap-3">
        {(['primary', 'purple', 'cyan', 'green', 'amber', 'orange', 'red', 'gray'] as const).map(v => (
          <Badge key={v} text={v} variant={v} />
        ))}
      </div>

      <div className="mt-8 space-y-5">
        <StepCard
          number={1}
          title='Use the highlight prop to feature a card'
          content='Set highlight={true} on ProviderCard to add an accent border and a "Featured" badge automatically.'
        />
        <StepCard
          number={2}
          title="Combine with Badge for extra context"
          content={
            <div className="flex items-center gap-2 mt-1">
              <span className="text-slate-400">Status:</span>
              <Badge text="Active" variant="green" />
              <Badge text="Beta" variant="amber" />
              <Badge text="Deprecated" variant="red" />
            </div>
          }
          accentColor="bg-purple-500"
        />
      </div>
    </div>
  );

  return (
    <ContentSlide
      title="ProviderCard & Badge"
      subtitle="Compare pricing plans, cloud providers, or any service. Use Badge for inline labels and status indicators."
      icon="🏪"
      tags={[{ text: 'ProviderCard' }, { text: 'Badge' }, { text: 'StepCard' }]}
      gradient="from-amber-400 to-orange-400"
      sections={[
        { label: 'Example: Provider Comparison', content: providersContent },
        { label: 'Badges & Steps',               content: badgesContent },
      ]}
    />
  );
}
