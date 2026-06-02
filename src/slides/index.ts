import type { SlideDefinition } from '@/types';
import { Slide01Title }    from './Slide01Title';
import { Slide02Content }  from './Slide02Content';
import { Slide03Demo }     from './Slide03Demo';
import { Slide04Models }   from './Slide04Models';
import { Slide05Providers } from './Slide05Providers';

/**
 * Slide registry — order here is presentation order.
 *
 * To add a slide:
 *   1. Create src/slides/SlideXX<Name>.tsx
 *   2. Import + add a SlideDefinition below
 *   3. Optionally add a `script` for the Teleprompter view
 */
export const slides: SlideDefinition[] = [
  {
    id: 'slide-01-title',
    title: 'Intro',
    component: Slide01Title,
    script: {
      duration: '1–2 min',
      anchors: [
        { id: 1, label: 'Opening',  x: 50, y: 30, scrollPct: 0 },
        { id: 2, label: 'Overview', x: 50, y: 65, scrollPct: 0 },
      ],
      paragraphs: [
        '§1 Opening',
        '[Welcome the audience, make eye contact]',
        "Welcome to this presentation. Today we'll be walking through a complete React-based presentation framework built with Tailwind CSS.",
        "This boilerplate gives you everything you need to build beautiful, keyboard-navigable slide decks — with no special presentation software required.",
        '---',
        '§2 Overview',
        '[Point to the slide]',
        "We have three slide templates, a full library of UI components, and even this teleprompter you're reading right now.",
        "Let's dive in!",
      ],
    },
  },

  {
    id: 'slide-02-content',
    title: 'Features',
    component: Slide02Content,
    script: {
      duration: '3–4 min',
      anchors: [
        { id: 1, label: 'Introduction',   x: 50, y: 30, scrollPct: 0  },
        { id: 2, label: 'Templates',      x: 50, y: 55, scrollPct: 40 },
        { id: 3, label: 'Getting Started',x: 50, y: 70, scrollPct: 65 },
        { id: 4, label: 'Components',     x: 50, y: 85, scrollPct: 85 },
      ],
      paragraphs: [
        '§1 Introduction',
        '[Navigate to the Features slide]',
        "This framework gives you three core templates and a suite of components to compose rich presentation content.",
        '---',
        '§2 Templates',
        '[Point to the three template cards]',
        "TitleSlide is your full-screen hero — use it for openers and section transitions.",
        "ContentSlide gives you a full-viewport intro followed by any number of scrollable sections. Perfect for detailed topics.",
        "DemoSlide sets the atmosphere for live walkthroughs with an atmospheric dark background and a numbered step list.",
        '---',
        '§3 Getting Started',
        "Creating a slide takes just two steps: write the component file, then register it in the index. That's it.",
        '§4 Components',
        "Here's the full component reference — Badge, CodeBlock, FeatureCard, ModelCard, StepCard, InfoTable, and ProviderCard. Each of the remaining slides in this deck demonstrates one or more of these.",
      ],
    },
  },

  {
    id: 'slide-03-demo',
    title: 'Demo',
    component: Slide03Demo,
    script: {
      duration: '2–5 min',
      anchors: [
        { id: 1, label: 'Demo Intro', x: 50, y: 25, scrollPct: 0 },
        { id: 2, label: 'Steps',      x: 50, y: 60, scrollPct: 0 },
      ],
      paragraphs: [
        '§1 Demo Intro',
        '[Switch to your terminal or browser window]',
        "Time for a live demonstration. Let's see how this looks in practice.",
        '§2 Steps',
        '[Walk through each step slowly, narrating as you go]',
        "Follow along as we work through each step. Feel free to ask questions at any point during the demo.",
      ],
    },
  },

  {
    id: 'slide-04-models',
    title: 'ModelCard',
    component: Slide04Models,
    script: {
      duration: '2–3 min',
      anchors: [
        { id: 1, label: 'Introduction', x: 50, y: 30, scrollPct: 0  },
        { id: 2, label: 'Model Tiers',  x: 50, y: 55, scrollPct: 45 },
        { id: 3, label: 'Table Guide',  x: 50, y: 85, scrollPct: 80 },
      ],
      paragraphs: [
        '§1 Introduction',
        '[Navigate to the ModelCard slide]',
        "The ModelCard component is designed for comparing AI models, API tiers, or any product that has a name, an ID, and a list of features.",
        '§2 Model Tiers',
        '[Point to the three cards]',
        "Each card has a gradient accent bar at the top, a tier badge, a description, and a Best For list. Pass the gradient and tierVariant props to customise the color scheme per card.",
        '§3 Table Guide',
        "Below the cards you'll find an InfoTable — great for quick comparison matrices. Use it whenever a table communicates something more clearly than prose.",
      ],
    },
  },

  {
    id: 'slide-05-providers',
    title: 'ProviderCard & Badge',
    component: Slide05Providers,
    script: {
      duration: '2–3 min',
      anchors: [
        { id: 1, label: 'Introduction',   x: 50, y: 30, scrollPct: 0  },
        { id: 2, label: 'Highlight prop', x: 50, y: 55, scrollPct: 40 },
        { id: 3, label: 'Badge variants', x: 50, y: 75, scrollPct: 70 },
      ],
      paragraphs: [
        '§1 Introduction',
        '[Navigate to the ProviderCard slide]',
        "ProviderCard is for comparing pricing plans, cloud providers, or any service with a name, a description, and a price.",
        '§2 Highlight prop',
        '[Point to the first card]',
        "Setting highlight to true adds an accent border and a Featured badge automatically — no extra markup needed.",
        '§3 Badge variants',
        '[Point to the badge strip]',
        "Badge supports eight color variants: primary, purple, cyan, green, amber, orange, red, and gray. Use them inline anywhere you need a quick label or status indicator.",
      ],
    },
  },
];
