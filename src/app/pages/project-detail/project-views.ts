import { Type } from '@angular/core';
import { ProjectData, StoryStep } from '../../data/projets/project.model';
import { DefaultContentComponent } from './views/default-content.component';
import { DassaultContentComponent, DassaultHeroComponent } from './views/dassault-content.component';
import { PlukaContentComponent, PlukaHeroComponent } from './views/pluka-content.component';
import { LightCrowdContentComponent, LightCrowdHeroComponent } from './views/lightcrowd-content.component';

export interface ProjectView {
    content: Type<unknown>;
    clip: 'blue' | 'red' | 'green'; // couleur de la pince (note de l'en-tête et résumé)
    hero?: Type<unknown>; // illustration / animation à droite du titre
    sections?: (project: ProjectData) => ProjectSection[]; // sommaire de la page
}

export interface ProjectSection { id: string; title: string }

/** Les sections d'une étude de cas, dans l'ordre. Leur <h2> a pour id « préfixe-clé ». */
const sections = (prefix: string, story: Record<string, StoryStep> = {}): ProjectSection[] =>
    Object.entries(story).map(([key, { step }]) => ({ id: `${prefix}-${key}`, title: step }));

export const DEFAULT_VIEW: ProjectView = { content: DefaultContentComponent, clip: 'red' };

// Les clés sont les `slug` de vos projets
export const PROJECT_VIEWS: Record<string, ProjectView> = {
    'dassault-systemes': { content: DassaultContentComponent, clip: 'blue', hero: DassaultHeroComponent, sections: (p) => sections('ds', { ...p.dassaultStory }) },
    lightcrowd: { content: LightCrowdContentComponent, clip: 'green', hero: LightCrowdHeroComponent, sections: (p) => sections('lc', { ...p.lightcrowdStory }) },
    pluka: {
        content: PlukaContentComponent, clip: 'red', hero: PlukaHeroComponent,
        sections: ({ plukaStory: s }) => { const { origin, ...steps } = s ?? {}; return sections('pluka', steps as Record<string, StoryStep>); },
    },
};