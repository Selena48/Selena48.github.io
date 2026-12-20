import { ProjectMetric, StoryStep } from './project.model';

interface TitledText {
  title: string;
  text: string;
}

interface TestStep extends TitledText {
  label: string;
  findings: string[];
  alt?: string;
}

/** Bouton à essayer : intitulé, puis un message par état */
export interface HoldTexts {
  label: string;
  idle: string;
  holding: string;
  early: string;
  sent: string;
}

/** Les textes acceptent les annotations de HighlightComponent : `**marqueur**`, `((rond))`, `~~vague~~`. */
export interface LightCrowdStory {
  problem: StoryStep & { origin: string; points: TitledText[] };
  context: StoryStep & { paragraphs: string[]; metrics: ProjectMetric[] };
  research: StoryStep & {
    paragraphs: string[];
    alt: string;
    quote: string;
    findingsTitle: string;
    findings: (TitledText & { insight: string })[];
    questionLabel: string;
    question: string;
  };
  ideation: StoryStep & {
    principles: TitledText & { items: TitledText[]; alt: string };
    concept: { title: string; paragraphs: string[]; alt: string };
  };
  design: StoryStep & {
    accessibility: { title: string; items: string[] };
    aesthetic: TitledText;
    note: string;
  };
  solution: StoryStep & {
    overview: string;
    features: (TitledText & { steps?: string; alt: string })[];
    question: string;
    tryIt: HoldTexts;
  };
  adoption: StoryStep & { text: string; steps: TitledText[] };
  testing: StoryStep & {
    paragraphs: string[];
    first: TestStep;
    adjustments: TestStep;
    second: TestStep;
  };
}
