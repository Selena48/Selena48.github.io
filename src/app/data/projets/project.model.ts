import { DassaultStory } from './dassault.model';
import { LightCrowdStory } from './lightcrowd.model';
import { PlukaStory } from './pluka.model';
export type ProjectType = 'entreprise' | 'academique';

export interface ProjectVisual {
  src: string;
  /** Dimensions du fichier : réservent la place avant le chargement. */
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
}

export interface ProjectRecommendation {
  quote: string[];
  author: string;
  role: string;
  relation: string;
  company: string;
  avatar?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

/** Résumé affiché en bas de page (« L'essentiel »). */
export interface ProjectBrief {
  metrics: ProjectMetric[];
  challenge: string;
  did: string[];
  result: string;
  next: string;
}

/** Icônes dessinées pour le portfolio : `nom.svg` et `nom-dark.svg` dans assets/icon. */
export type IconName =
  | 'architecture'
  | 'audit'
  | 'benchmark'
  | 'croquis'
  | 'persona'
  | 'user-flow'
  | 'video'
  | 'wireframe';

/** Une étape du projet : `step` nomme la section (et le sommaire), `title` la raconte en sous-titre. */
export interface StoryStep {
  step: string;
  title: string;
}

/** Livrable illustré. */
export interface ProjectDeliverable {
  icon: IconName;
  label: string;
}

export interface ProjectData {
  slug: string;
  order: number;
  titre: string;
  type: ProjectType;
  stamp: string;
  organisation: string;
  img?: string;
  periode: string;
  /** Durée du projet lui-même, si elle diffère de `periode`. */
  timeline?: string;
  role: string;
  team?: string;
  tools: string[];
  summaryContext: string;
  summaryResult: string;
  brief?: ProjectBrief;
  contexte: {
    paragraphs: string[];
    keyQuestion?: string;
    metrics?: ProjectMetric[];
  };
  probleme: {
    lead: string;
    paragraphs: string[];
    points: ProjectHighlight[];
  };
  demarche: {
    lead: string;
    paragraphs: string[];
    steps: ProjectHighlight[];
  };
  resultat: {
    lead: string;
    paragraphs: string[];
    outcomes: ProjectHighlight[];
    deliverables: string[];
  };
  visuels: ProjectVisual[];
  recommandation?: ProjectRecommendation;
  note?: string;
  confidentiel: boolean;
  deliverables?: ProjectDeliverable[];
  /** Remplace le titre commun de la section des livrables. */
  deliverablesHeading?: string;
  dassaultStory?: DassaultStory;
  plukaStory?: PlukaStory;
  lightcrowdStory?: LightCrowdStory;
}

