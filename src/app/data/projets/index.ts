import { SiteLang } from '../../services/i18n.service';
import { DASSAULT_SYSTEMES_PROJECT } from './dassault-systemes';
import { LIGHTCROWD_PROJECT } from './lightcrowd';
import { PLUKA_PROJECT } from './pluka';
import { ProjectData } from './project.model';
import {
  DASSAULT_SYSTEMES_PROJECT_FR,
  LIGHTCROWD_PROJECT_FR,
  PLUKA_PROJECT_FR,
} from './projets-fr';

export const PROJETS: ProjectData[] = [
  DASSAULT_SYSTEMES_PROJECT,
  PLUKA_PROJECT,
  LIGHTCROWD_PROJECT,
];

export const PROJETS_FR: ProjectData[] = [
  DASSAULT_SYSTEMES_PROJECT_FR,
  PLUKA_PROJECT_FR,
  LIGHTCROWD_PROJECT_FR,
];

export function getProjects(lang: SiteLang = 'en'): ProjectData[] {
  return lang === 'fr' ? PROJETS_FR : PROJETS;
}

export function getProjectBySlug(
  slug: string | null,
  lang: SiteLang = 'en'
): ProjectData | undefined {
  if (!slug) {
    return undefined;
  }
  return getProjects(lang).find((project) => project.slug === slug);
}
