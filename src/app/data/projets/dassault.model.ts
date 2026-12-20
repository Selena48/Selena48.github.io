import { IconName, ProjectMetric, StoryStep } from './project.model';

interface TitledText {
  title: string;
  text: string;
}

type IconText = TitledText & { icon: IconName };

type Visual = { src: string; alt: string; width: number; height: number };

/** Les textes acceptent les annotations de HighlightComponent : `**marqueur**`, `((rond))`, `~~vague~~`. */
export interface DassaultStory {
  problem: StoryStep & { text: string; points: TitledText[] };
  context: StoryStep & {
    paragraphs: string[];
    questionLabel: string;
    question: string;
    metrics: ProjectMetric[];
  };
  research: StoryStep & {
    note: string;
    steps: (TitledText & { methods: (IconText & { tags: string[]; images?: Visual[] })[] })[];
    findingsTitle: string;
    findingsLead: string;
    findingsText: string;
    findings: (TitledText & { insight: string })[];
  };
  approach: StoryStep & { text: string; tracks: IconText[] };
  library: StoryStep & { points: TitledText[]; visuals: (Visual & { caption: string })[] };
  experiment: StoryStep & {
    paragraphs: string[];
    protocolTitle: string;
    protocol: TitledText[];
    resultsTitle: string;
    metrics: (ProjectMetric & { image: Visual })[];
    caption: string;
    scores: {
      title: string;
      note: string;
      columns: string[];
      rows: { label: string; values: string[] }[];
    };
    learnings: IconText[];
    takeaway: string;
  };
  application: StoryStep & {
    brief: string;
    steps: string[];
    highlight: string;
    conclusion: string;
  };
  outcome: StoryStep & { columns: { title: string; items: string[] }[] };
  vision: StoryStep & {
    paragraphs: string[];
    steps: { title: string; lead: string; items: string[] }[];
    closing: string;
  };
}
