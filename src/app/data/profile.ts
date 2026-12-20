import { SiteLang } from '../services/i18n.service';

export interface ProfileData {
  name: string;
  role: string;
  heroTag: string;
  heroTitle: string;
  oneLiner: string;
  intro: string;
  statusLabel: string;
  locations: string;
  remoteNote: string;
  email: string;
  linkedin: string;
  github: string;
  resumeHref: string;
}

const SHARED_PROFILE = {
  name: 'Sélèna Boullée',
  remoteNote: '', // [À COMPLÉTER : politique de télétravail si souhaitée]
  email: 'selena.boullee@gmail.com',
  linkedin: 'https://www.linkedin.com/in/s%C3%A9l%C3%A8na-boull%C3%A9e-8437bb237/',
  github: 'https://github.com/Selena48',
  resumeHref: 'CV_Selena-2026.pdf',
} as const;

export const PROFILE_BY_LANG: Record<SiteLang, ProfileData> = {
  en: {
    ...SHARED_PROFILE,
    role: 'Product design',
    heroTag: 'Product Design · UX Audits · Design Systems & AI',
    heroTitle: 'Analytical Product Designer, grounded in code & systems.',
    oneLiner: 'Analytical Product Designer, grounded in code & systems.',
    intro:
      'I bridge UX audits, Design Systems, and Agentic AI workflows, using a web development background to uncover user friction and design scalable, developer-ready products.',
    statusLabel: 'Resume (PDF)',
    locations: 'Paris · Barcelona · Taiwan',
  },
  fr: {
    ...SHARED_PROFILE,
    role: 'Product design',
    heroTag: 'Product Design · Audits UX · Design Systems & IA',
    heroTitle: 'Product Designer analytique, ancrée dans le code et les systèmes.',
    oneLiner: 'Product Designer analytique, ancrée dans le code et les systèmes.',
    intro:
      'Je relie audits UX, Design Systems et workflows IA agentiques, en mobilisant ma formation en développement web pour identifier les frictions et concevoir des produits évolutifs, prêts pour l’intégration.',
    statusLabel: 'À la recherche d’un CDI ou d’un CDD',
    locations: 'Paris · Barcelone · Taïwan',
  },
};

export const PROFILE = PROFILE_BY_LANG.en;

export function getProfile(lang: SiteLang): ProfileData {
  return PROFILE_BY_LANG[lang];
}
