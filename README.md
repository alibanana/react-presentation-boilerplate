# React Presentation Boilerplate

[![Use this template](https://img.shields.io/badge/Use%20this%20template-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://github.com/alibanana/react-presentation-boilerplate/generate)

A dark-themed, keyboard-navigable presentation framework built with **React 18**, **TypeScript**, **Vite 6**, and **Tailwind CSS v3**.

## Features

- **3 slide templates** — TitleSlide, ContentSlide (scrollable sections), DemoSlide
- **7 UI components** — Badge, CodeBlock, FeatureCard, ModelCard, StepCard, InfoTable, ProviderCard
- **Keyboard navigation** — `←`/`→` change slides, `↑`/`↓` scroll within a slide, `Home`/`End` jump to first/last, `PageUp`/`PageDown` also work
- **Teleprompter view** — open `/teleprompter` in a second tab; syncs to the presentation in real time via `localStorage`
- **Slide entry animation** on every navigation (fixes blank-first-slide bug from the original HTML version)
- **Syntax-highlighted code blocks** with copy button (`react-syntax-highlighter`, Prism/tomorrow)
- **404 page** for unknown routes
- Fully typed TypeScript throughout

## Getting Started

```bash
npm install
npm run dev
```

- Presentation: `http://localhost:5173/`
- Teleprompter: `http://localhost:5173/teleprompter`

## Adding a Slide

**1. Create your slide component** in `src/slides/`:

```tsx
// src/slides/Slide06MyTopic.tsx
import { ContentSlide } from '@/templates/ContentSlide';

export function Slide06MyTopic() {
  return (
    <ContentSlide
      title="My Topic"
      subtitle="A compelling one-liner"
      icon="🎯"
      tags={[{ text: 'React', variant: 'cyan' }]}
      gradient="from-cyan-400 to-blue-400"
      sections={[
        { label: 'Details', content: <p>Your content here</p> },
      ]}
    />
  );
}
```

**2. Register it** in `src/slides/index.ts`:

```ts
import { Slide06MyTopic } from './Slide06MyTopic';

export const slides: SlideDefinition[] = [
  // ...existing slides
  {
    id: 'slide-06-my-topic',
    title: 'My Topic',
    component: Slide06MyTopic,
    script: {
      duration: '2 min',
      anchors: [{ id: 1, label: 'Intro', x: 50, y: 30, scrollPct: 0 }],
      paragraphs: [
        '§1 Intro',
        '[Walk to the demo machine]',
        'Talk about the main point here.',
      ],
    },
  },
];
```

Slide order in the array is the presentation order.

## Slide Templates

### `TitleSlide`
Full-screen centered hero. Best for the opener and section transitions.

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `ReactNode` | yes | — | Main headline |
| `subtitle` | `string` | no | — | Supporting description |
| `tags` | `{ text, variant? }[]` | no | `[]` | Pill badges above the title |
| `meta` | `ReactNode` | no | — | Small line below subtitle (name, date, etc.) |
| `gradient` | `string` | no | `'from-indigo-400 via-purple-400 to-cyan-400'` | Tailwind gradient classes for title text |

### `ContentSlide`
Full-viewport intro followed by scrollable content sections. Best for detailed topics.

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes | — | Slide title |
| `subtitle` | `string` | no | — | Shown in the intro viewport |
| `icon` | `string` | no | — | Large emoji above the title |
| `tags` | `{ text, variant? }[]` | no | `[]` | Pill badges |
| `gradient` | `string` | no | `'from-indigo-400 to-purple-400'` | Title gradient |
| `sections` | `{ label, content }[]` | no | `[]` | Scrollable sections below the intro |

### `DemoSlide`
Atmospheric full-screen slide for live demo breaks. Darker background, corner bracket decorations.

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes | — | Main title |
| `subtitle` | `string` | no | — | Supporting text |
| `icon` | `string` | no | `'🖥️'` | Large emoji |
| `tag` | `string` | no | `'Demo'` | Badge label |
| `tagVariant` | `BadgeVariant` | no | `'cyan'` | Badge color |
| `gradient` | `string` | no | `'from-cyan-400 to-emerald-400'` | Title gradient |
| `steps` | `string[]` | no | `[]` | Numbered steps shown below the subtitle |

## UI Components

### `Badge`
Color-coded pill tag.

```tsx
import { Badge } from '@/components/ui';
<Badge text="TypeScript" variant="cyan" />
```

**Variants:** `primary` · `purple` · `cyan` · `green` · `amber` · `orange` · `red` · `gray`

---

### `CodeBlock`
Syntax-highlighted code with a macOS-style header and copy button.

```tsx
import { CodeBlock } from '@/components/ui/CodeBlock';
<CodeBlock language="typescript" title="example.ts" code={`const x = 1;`} />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` | — | The code string to display |
| `language` | `string` | `'bash'` | Syntax language |
| `title` | `string` | `''` | Optional filename shown in the header |

**Supported languages:** `bash` · `shell` · `powershell` · `yaml` · `json` · `javascript` · `typescript` · `tsx` · `jsx` · `markdown` · `text`

---

### `FeatureCard`
Glass-effect card with an icon, title, description, and optional badges.

```tsx
import { FeatureCard } from '@/components/ui';
<FeatureCard icon="⚡" title="Fast" description="..." badges={[{ text: 'Vite', variant: 'amber' }]} />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `string` | — | Emoji or character |
| `title` | `string` | — | Card heading |
| `description` | `string` | — | Body text |
| `badges` | `{ text, variant? }[]` | `[]` | Optional badge row |
| `accentColor` | `string` | `'border-indigo-500/30'` | Tailwind border class for the card edge |

---

### `ModelCard`
API model card with a colored top bar, model ID, description, and use-case list.

```tsx
import { ModelCard } from '@/components/ui';
<ModelCard name="Claude Opus" modelId="claude-opus-4-8" tier="Most Capable" description="..." />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Display name |
| `modelId` | `string` | — | API identifier shown in monospace |
| `tier` | `string` | — | Badge label |
| `tierVariant` | `BadgeVariant` | `'primary'` | Badge color |
| `description` | `string` | — | Short description |
| `useCases` | `string[]` | `[]` | "Best For" bullet list |
| `gradient` | `string` | `'from-indigo-500 to-purple-500'` | Top bar + bullet dot gradient |

---

### `StepCard`
Numbered step with a circle accent, title, and rich content.

```tsx
import { StepCard } from '@/components/ui';
<StepCard number={1} title="Install" content={<CodeBlock ... />} accentColor="bg-cyan-500" />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `number` | `number` | — | Step number shown in the circle |
| `title` | `string` | — | Step heading |
| `content` | `ReactNode` | — | Body — any JSX |
| `accentColor` | `string` | `'bg-indigo-500'` | Tailwind background class for the number circle |

---

### `InfoTable`
Styled dark table with a header row and hover states.

```tsx
import { InfoTable } from '@/components/ui';
<InfoTable
  headers={['Model', 'Speed', 'Cost']}
  rows={[['Opus', 'Moderate', 'High'], ['Haiku', 'Fastest', 'Low']]}
/>
```

| Prop | Type | Description |
|---|---|---|
| `headers` | `string[]` | Column header labels |
| `rows` | `(string \| ReactNode)[][]` | Table rows; first cell is styled as a label |

---

### `ProviderCard`
Pricing / provider card with logo, name, description, plan, and price.

```tsx
import { ProviderCard } from '@/components/ui';
<ProviderCard logo="🤖" name="Anthropic" description="..." plan="API" price="Pay-as-you-go" highlight />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `logo` | `string` | — | Emoji or character |
| `name` | `string` | — | Provider name |
| `description` | `string` | — | Short description |
| `plan` | `string` | — | Plan label shown in the footer |
| `price` | `string` | — | Price shown in the footer |
| `highlight` | `boolean` | `false` | Adds indigo ring + "Featured" badge |

## Teleprompter

Open `/teleprompter` in a second browser tab while presenting. It stays in sync with the main presentation via `localStorage`.

**Features:**
- Live scaled preview of the current slide with numbered anchor dots
- Script area renders §N section breaks, `[cue]` stage directions, `---` dividers, and large-serif paragraphs
- Resizable sidebar (drag handle, double-click to reset to default width)
- Keyboard: `←`/`→` change slides · `↑`/`↓` scroll the script · `F` toggle fullscreen

**Script paragraph format** (in `SlideDefinition.script.paragraphs`):
```
§1 Section Title    → numbered section break (anchored)
[stage direction]   → green italic cue
---                 → horizontal rule
Regular text        → large serif paragraph
```

## Project Structure

```
src/
├── templates/          # TitleSlide, ContentSlide, DemoSlide
├── components/
│   ├── ui/             # Badge, CodeBlock, cards/
│   ├── layout/         # NavBar, SlideContainer
│   └── teleprompter/   # SlidePreview, ScriptContent
├── pages/              # TeleprompterPage, NotFoundPage
├── context/            # PresentationContext
├── slides/             # Your slides + index.ts registry
├── types/              # Shared TypeScript types
└── styles/             # index.css, teleprompter.css
```

## Scripts

```bash
npm run dev      # Dev server → http://localhost:5173
npm run build    # TypeScript check + Vite production build
npm run preview  # Serve production build locally
```

## Production Deployment

The app uses `BrowserRouter` (clean URLs). Your host must rewrite all paths to `index.html`:

- **Netlify** — add a `public/_redirects` file: `/* /index.html 200`
- **nginx** — `try_files $uri /index.html;`
- **Apache** — `.htaccess` with `FallbackResource /index.html`
