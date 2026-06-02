import type { ComponentType } from 'react';

export type BadgeVariant =
  | 'primary'
  | 'purple'
  | 'cyan'
  | 'green'
  | 'amber'
  | 'red'
  | 'gray'
  | 'orange';

export interface TeleprompterAnchor {
  id: number;
  label: string;
  /** Horizontal position as % of mini-preview width */
  x: number;
  /** Vertical position as % of mini-preview height */
  y: number;
  /** 0–100: how far down the slide's scrollable area this anchor lives */
  scrollPct: number;
}

export interface SlideScript {
  /** Estimated speaking time shown in teleprompter header */
  duration?: string;
  /** Numbered anchor points that sync the mini preview to script position */
  anchors?: TeleprompterAnchor[];
  /**
   * Script lines. Supported formats:
   *   §N Label text   → section break with numbered circle
   *   [stage cue]     → green italic stage direction
   *   ---             → horizontal divider
   *   regular text    → paragraph in large serif
   */
  paragraphs: string[];
}

export interface SlideDefinition {
  id: string;
  title: string;
  component: ComponentType;
  /** Optional presenter script shown in the Teleprompter view */
  script?: SlideScript;
}
