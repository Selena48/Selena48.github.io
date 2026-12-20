import { IconName, StoryStep } from './project.model';

/** Étape racontée en texte, avec son visuel. */
type VisualStep = StoryStep & { paragraphs: string[]; alt: string };

/** Les textes acceptent les annotations de HighlightComponent : `**marqueur**`, `((rond))`, `~~vague~~`. */
export interface PlukaStory {
  origin: { title: string; text: string };
  problem: StoryStep & {
    text: string;
    question: string;
    points: { icon: IconName; title: string; text: string }[];
  };
  research: VisualStep & {
    findingsTitle: string;
    findings: { title: string; text: string; insight: string }[];
  };
  personas: VisualStep;
  identity: VisualStep & { highlight: string };
  wireframing: VisualStep;
  iterations: VisualStep;
  outcome: StoryStep & { paragraphs: string[] };
}
