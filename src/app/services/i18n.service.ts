import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type SiteLang = 'en' | 'fr';

const STORAGE_KEY = 'portfolio-lang';

const UI_TEXT = {
  en: {
    skipToContent: 'Skip to content',
    common: {
      skipToContent: 'Skip to content',
      newTab: '(opens in a new tab)',
      backToTop: 'Back to top',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    nav: {
      ariaLabel: 'Main navigation',
      projects: 'Projects',
      about: 'About',
      resume: 'Resume',
      contact: 'Contact me',
      langSwitchAria: 'Language selection',
      darkMode: 'Dark theme',
    },
    footer: {
      contactEyebrow: 'Contact',
      contactTitle: "Let's make something meaningful.",
      contactSubtitle: 'Have an idea, a question or simply want to connect? Let’s talk.',
      emailLabel: 'Email',
      pages: 'Pages',
      connect: 'Connect',
      resume: 'Resume (PDF)',
    },
    home: {
      bonjour: 'Bonjour !',
      heroPrefix: "I'm Sélèna, an Analytical",
      heroHighlight: 'Product Designer,',
      heroSuffix: 'grounded in code & systems.',
      keepDesigning: 'get to know me',
      viewProjects: 'View my projects',
      lookingForCdi: 'Looking for a permanent or fixed-term role (CDI / CDD)',
      resume: 'Resume (PDF)',
      portraitAlt: 'Portrait of Sélèna Boullée by a sunlit window',
      folders: {
        label: 'Open a folder',
        me: 'Me',
        next: 'Where',
        how: 'How',
        taiwan: 'Taiwan',
        paris: 'Paris',
        click: 'click',
        howAlt: 'Sélèna Boullée in a blue shirt, taking a mirror photo',
        claudeSkill: '+ Claude skill',
        skills: {
          audit: 'UX audit',
          system: 'Design system',
          dev: 'Web dev',
          research: 'UX research',
          claude: 'Claude Code & Cowork',
          facilitation: 'Facilitation',
        },
      },
      selectedProjects: 'Selected projects',
      allProjects: 'All projects →',
      someNotes: 'Some notes',
      recommendations: 'Recommendations',
      ai: {
        title: 'AI, and what I do with it',
        lead: [
          'With AI, I build and change a prototype much faster. I can test several versions of an idea and iterate far more often.',
          'I spend the time saved on what really matters: framing the right problem, shaping the user journey and testing with users. That is how you avoid a generic interface that fits neither the product nor its users.',
        ],
        points: [
          {
            title: 'Researching an AI agent experience',
            text: 'At Dassault Systèmes, I contributed to the design of an AI agent and assistant for industrial platforms that handle sensitive data. My role was research: exploring the new challenges they raise, starting with conversational experience.',
          },
          {
            title: 'Bringing AI into a team',
            text: 'Shared guidelines, components documented for agents, and ways to evaluate what AI produces.',
          },
          {
            title: 'Building skills for AI',
            text: 'UX audit and user research skills, so that prototyping with AI stays grounded in real users. The field moves fast: I keep learning.',
          },
        ],
      },
    },
    ticket: {
      ariaLabel: 'Availability status',
      header: 'Availability',
    },
    projectCard: {
      challengeLabel: 'The Challenge',
      outcomeLabel: 'Outcome',
      viewMore: 'View more →',
      roleLabel: 'Role: ',
      viewProject: 'View project',
      caseStudy: 'Case study →',
    },
    notebookNote: {
      label: 'Field note',
    },
    projectsPage: {
      eyebrow: 'Projects',
      title: 'Selected case studies',
      intro:
        'Three projects spanning AI and Design Systems at Dassault Systèmes, consumer health UX at Kalya Santé (Pluka), and wearable crowd safety research (LightCrowd).',
    },
    projectDetail: {
      backToProjects: '← All projects',
      overviewAria: 'Project overview',
      roleLabel: 'Role',
      timelineLabel: 'Timeline',
      teamLabel: 'Team',
      outcomeSummaryLabel: 'Outcome summary',
      toolsLabel: 'Tools',
      contextTitle: 'Context',
      keyQuestion: 'Key question',
      problemTitle: 'Problem',
      approachTitle: 'Approach',
      outcomeTitle: 'Outcome',
      deliverablesTitle: 'Deliverables',
      tocTitle: 'Project contents',
      tocFollow: 'Current section',
      enlarge: 'Enlarge image',
      deliverablesHeading: 'From Research to Prototype: Deliverables',
      visualsTitle: 'Project visuals',
      recommendationTitle: 'Recommendation',
      paginationAria: 'Project pagination',
      nextPrefix: 'Next: ',
      contactMe: 'Contact me',
      recruiterNote: {
        question: 'Recruiting, and no time to read it all?',
        link: 'Skip to the short version ↓',
      },
      brief: {
        title: 'The short version',
        challengeLabel: 'Challenge',
        didLabel: 'What I did',
        resultLabel: 'Result',
        readAll: '↑ Read the full case study',
      },
      notFoundTitle: 'Project not found',
      notFoundDesc: 'This project slug does not match any case study in the portfolio.',
      notFoundCta: 'Back to projects',
    },
    aboutPage: {
      eyebrow: 'About',
      introP1:
        "My path into product design grew naturally from a Bachelor's in Web Development and Multimedia (MMI) and a foundation in cognitive psychology to a Master's in Experience Design at UTC Compiègne.",
      introP2:
        'I do not treat engineering as a closed chapter; it is an active lens. Understanding front-end constraints, component logic, and technical feasibility helps me frame pragmatic design decisions and collaborate directly with developers.',
      academicAria: 'Academic foundation',
      academicTitle: 'Foundation & trajectory',
      academicSteps: [
        {
          degree: "Master's in Experience Design",
          detail: 'UTC Compiègne · UX research, interaction design, AI & cognitive science',
        },
        {
          degree: "Bachelor's in Web Development & Multimedia (MMI)",
          detail: 'Front-end architecture, component logic, web engineering',
        },
        {
          degree: 'Cognitive Psychology Foundation',
          detail: 'Mental models, attention, perception & human decision-making',
        },
      ],
      workTitle: 'How I work',
      coreStrengths: [
        {
          number: '01',
          title: 'Uncovering the Root Problem (UX Audits)',
          fruit: 'apple' as const,
          description:
            'I enjoy diving into complex, messy interfaces to audit existing flows, identify user friction, and clarify the root problem before designing UI screens.',
        },
        {
          number: '02',
          title: 'Systems Thinking & Design Systems',
          fruit: 'kaki' as const,
          description:
            'I focus on structuring reusable components and clear documentation so products stay coherent as they grow. I have not led a large-scale Design System solo yet, and I am eager to learn and grow within a mature product team.',
        },
        {
          number: '03',
          title: 'Agentic AI & AI-Ready Documentation',
          fruit: 'pear' as const,
          description:
            'During my recent 6-month R&D internship at Dassault Systèmes (DELMIA), I researched how AI agents interpret Design Systems and saw in experimentation (0.25 to 0.75 accuracy on Tree View) how clearer documentation makes AI-assisted design and code generation more predictable.',
        },
      ],
      scenarioEyebrow: "What I'm looking for",
      scenarioTitle: 'User scenario: my job search',
      scenarioMeta: 'Actor: Junior Product Designer · Goal: CDI / CDD',
      stepPrefix: 'Step ',
      scenarioSteps: [
        {
          step: '01',
          phase: 'Context & trigger',
          description:
            'A product team in Paris, Barcelona, or Taiwan needs a junior Product Designer (CDI or CDD) who can navigate complex interfaces and speak the same language as developers.',
        },
        {
          step: '02',
          phase: 'First weeks: UX audit',
          description:
            'I map existing flows, review usability friction, and clarify the root user problem before proposing new screens.',
        },
        {
          step: '03',
          phase: 'Collaboration & systems',
          description:
            'I work closely with engineers to contribute to reusable Figma components, clear documentation, and AI-ready Design System habits while learning from senior peers.',
        },
        {
          step: '04',
          phase: 'Target outcome',
          description:
            'Structured, developer-ready interfaces, tighter handoffs, and measurable progress alongside a supportive product team.',
        },
      ],
      nextStepLabel: 'Next step in the flow',
      viewProjects: 'View projects',
      contactMe: 'Contact me',
      resume: 'Resume (PDF)',
      beyondTitle: 'Beyond the screen',
      beyondItems: [
        {
          fruit: 'kaki' as const,
          label: 'Cooking & Chinese culinary medicine',
          detail:
            'Interested in cooking, culinary medicine, and Chinese medicine, exploring how everyday food and habits support balance.',
        },
        {
          fruit: 'fig' as const,
          label: 'Scrapbooking & creative crafts',
          detail:
            'Keeping travel notebooks, scrapbooking, and hands-on creative crafts away from screens.',
        },
        {
          fruit: 'citrus' as const,
          label: 'Volunteering & student inclusion',
          detail:
            'Volunteering in a solidarity grocery store and supporting the integration and inclusion of international students.',
        },
        {
          fruit: 'kiwi' as const,
          label: 'Badminton, Taiwan & curiosity',
          detail:
            'Playing badminton, reading about cognitive science and AI, drawing inspiration from Taiwan, and sharing focus time with a black cat.',
        },
      ],
    },
  },
  fr: {
    skipToContent: 'Aller au contenu',
    common: {
      skipToContent: 'Aller au contenu',
      newTab: '(nouvel onglet)',
      backToTop: 'Retour en haut',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    nav: {
      ariaLabel: 'Navigation principale',
      projects: 'Projets',
      about: 'À propos',
      resume: 'CV',
      contact: 'Me contacter',
      langSwitchAria: 'Choix de la langue',
      darkMode: 'Thème sombre',
    },
    footer: {
      contactEyebrow: 'Contact',
      contactTitle: 'Construisons quelque chose d’utile.',
      contactSubtitle: 'Une idée, une question ou simplement envie d’échanger ? Discutons.',
      emailLabel: 'E-mail',
      pages: 'Pages',
      connect: 'Liens',
      resume: 'CV (PDF)',
    },
    home: {
      bonjour: 'Bonjour !',
      heroPrefix: 'Je suis Sélèna,',
      heroHighlight: 'Product Designer,',
      heroSuffix: 'analytique et ancrée dans le code et les systèmes.',
      keepDesigning: 'A propos de moi',
      viewProjects: 'Voir mes projets',
      lookingForCdi: 'À la recherche d’un CDI / CDD',
      resume: 'CV (PDF)',
      portraitAlt: 'Portrait de Sélèna Boullée près d’une fenêtre ensoleillée',
      folders: {
        label: 'Ouvrir un dossier',
        me: 'Moi',
        next: 'Disponibilité',
        how: 'Méthode',
        taiwan: 'Taïwan',
        paris: 'Paris',
        click: 'clic',
        howAlt: 'Sélèna Boullée en chemise bleue, se prenant en photo dans un miroir',
        claudeSkill: '+ skill Claude',
        skills: {
          audit: 'Audit UX',
          system: 'Design system',
          dev: 'Dev web',
          research: 'UX Research',
          claude: 'Claude Code & Cowork',
          facilitation: 'Facilitation',
        },
      },
      selectedProjects: 'Projets sélectionnés',
      allProjects: 'Tous les projets →',
      someNotes: 'Quelques notes',
      recommendations: 'Recommandations',
      ai: {
        title: 'L’IA, et ce que j’en fais',
        lead: [
          'Avec l’IA, je construis et je modifie un prototype beaucoup plus vite. Je peux tester plusieurs versions d’une idée et itérer bien plus souvent.',
          'Le temps gagné, je le consacre à ce qui compte vraiment\u00a0: poser le bon problème, construire le parcours utilisateur et tester avec les utilisateurs. C’est ce qui évite une interface générique, qui ne correspond ni au produit ni à ses utilisateurs.',
        ],
        points: [
          {
            title: 'Explorer l’expérience d’un agent IA',
            text: 'Chez Dassault Systèmes, j’ai participé à la conception d’un agent et d’un assistant IA pour des plateformes industrielles aux données sensibles. Mon rôle\u00a0: la recherche, pour explorer les nouveaux enjeux qu’ils posent, à commencer par l’expérience conversationnelle.',
          },
          {
            title: 'Intégrer l’IA dans une équipe',
            text: 'Des guidelines communes, des composants documentés pour les agents et des méthodes pour évaluer ce que l’IA produit.',
          },
          {
            title: 'Créer des skills pour l’IA',
            text: 'Des skills d’audit UX et de recherche utilisateur, pour que le prototypage avec l’IA reste ancré dans les vrais besoins des utilisateurs. Le sujet évolue vite\u00a0: je continue à me former.',
          },
        ],
      },
    },
    ticket: {
      ariaLabel: 'Statut de disponibilité',
      header: 'Disponibilité',
    },
    projectCard: {
      challengeLabel: 'Le défi',
      outcomeLabel: 'Résultat',
      viewMore: 'Voir plus →',
      roleLabel: 'Rôle : ',
      viewProject: 'Voir le projet',
      caseStudy: 'Étude de cas →',
    },
    notebookNote: {
      label: 'Note de carnet',
    },
    projectsPage: {
      eyebrow: 'Projets',
      title: 'Études de cas sélectionnées',
      intro:
        "Trois projets couvrant l'IA et les Design Systems chez Dassault Systèmes, la santé grand public chez Kalya Santé (Pluka) et la sécurité en concert (LightCrowd).",
    },
    projectDetail: {
      backToProjects: '← Tous les projets',
      overviewAria: 'Aperçu du projet',
      roleLabel: 'Rôle',
      timelineLabel: 'Durée',
      teamLabel: 'Équipe',
      outcomeSummaryLabel: 'Résultat clé',
      toolsLabel: 'Outils',
      contextTitle: 'Contexte',
      keyQuestion: 'Question clé',
      problemTitle: 'Problème',
      approachTitle: 'Démarche',
      outcomeTitle: 'Résultat',
      deliverablesTitle: 'Livrables',
      tocTitle: 'Sommaire du projet',
      tocFollow: 'Section en cours',
      enlarge: 'Agrandir l’image',
      deliverablesHeading: 'De la recherche au prototype : livrables',
      visualsTitle: 'Visuels du projet',
      recommendationTitle: 'Recommandation',
      paginationAria: 'Navigation entre projets',
      nextPrefix: 'Suivant : ',
      contactMe: 'Me contacter',
      recruiterNote: {
        question: 'Vous recrutez et n’avez pas le temps de tout lire ?',
        link: 'Aller à l’essentiel ↓',
      },
      brief: {
        title: 'L’essentiel',
        challengeLabel: 'Défi',
        didLabel: 'Ce que j’ai fait',
        resultLabel: 'Résultat',
        readAll: '↑ Lire l’étude de cas complète',
      },
      notFoundTitle: 'Projet introuvable',
      notFoundDesc: "Ce lien ne correspond à aucune étude de cas du portfolio.",
      notFoundCta: 'Retour aux projets',
    },
    aboutPage: {
      eyebrow: 'À propos',
      introP1:
        "Mon parcours en design produit s'est construit naturellement depuis un BUT Métiers du Multimédia et de l'Internet (développement web) et une base en psychologie cognitive vers un Master Experience Design à l'UTC Compiègne.",
      introP2:
        "Je ne considère pas le code comme un chapitre terminé, mais comme une grille de lecture active. Comprendre les contraintes front-end, la logique des composants et la faisabilité technique m'aide à formuler des choix pragmatiques et à collaborer directement avec les développeurs.",
      academicAria: 'Parcours académique',
      academicTitle: 'Socle et trajectoire',
      academicSteps: [
        {
          degree: 'Master Experience Design',
          detail: 'UTC Compiègne · Recherche UX, design d’interaction, IA et sciences cognitives',
        },
        {
          degree: 'BUT Métiers du Multimédia et de l’Internet (MMI)',
          detail: 'Développement web, architecture front-end, logique de composants',
        },
        {
          degree: 'Base en psychologie cognitive',
          detail: 'Modèles mentaux, attention, perception et prise de décision',
        },
      ],
      workTitle: 'Façon de travailler',
      coreStrengths: [
        {
          number: '01',
          title: 'Identifier le vrai problème (Audits UX)',
          fruit: 'apple' as const,
          description:
            "J'aime plonger dans des interfaces complexes pour auditer les parcours existants, repérer les frictions et clarifier le problème de fond avant de dessiner des écrans.",
        },
        {
          number: '02',
          title: 'Pensée systémique & Design Systems',
          fruit: 'kaki' as const,
          description:
            "Je m'attache à structurer des composants réutilisables et une documentation claire pour garder des produits cohérents. Je n'ai pas encore piloté un grand Design System seule, et j'ai envie d'apprendre et de progresser dans une équipe produit structurée.",
        },
        {
          number: '03',
          title: 'IA agentique & documentation adaptée',
          fruit: 'pear' as const,
          description:
            "Lors de mon récent stage R&D de 6 mois chez Dassault Systèmes (DELMIA), j'ai étudié comment les agents IA lisent les Design Systems et montré par l'expérimentation (précision de 0,25 à 0,75 sur Tree View) qu'une documentation claire rend la génération assistée par IA plus prévisible.",
        },
      ],
      scenarioEyebrow: 'Ce que je recherche',
      scenarioTitle: "Scénario utilisateur : ma recherche d'emploi",
      scenarioMeta: 'Actrice : Product Designer junior · Objectif : CDI / CDD',
      stepPrefix: 'Étape ',
      scenarioSteps: [
        {
          step: '01',
          phase: 'Contexte et déclencheur',
          description:
            'Une équipe produit à Paris, Barcelone ou Taïwan recherche une Product Designer junior (CDI ou CDD) capable de naviguer dans des interfaces complexes et de parler le même langage que les développeurs.',
        },
        {
          step: '02',
          phase: 'Premières semaines : audit UX',
          description:
            'Je cartographie les parcours existants, relève les frictions et clarifie le problème utilisateur avant de proposer de nouveaux écrans.',
        },
        {
          step: '03',
          phase: 'Collaboration & systèmes',
          description:
            'Je travaille avec les développeurs sur des composants Figma réutilisables, une documentation claire et des pratiques Design System adaptées à l’IA, tout en apprenant aux côtés de profils seniors.',
        },
        {
          step: '04',
          phase: 'Résultat attendu',
          description:
            'Des interfaces structurées, prêtes pour l’intégration, des passations fluides et une progression continue au sein d’une équipe produit.',
        },
      ],
      nextStepLabel: 'Prochaine étape du parcours',
      viewProjects: 'Voir les projets',
      contactMe: 'Me contacter',
      resume: 'CV (PDF)',
      beyondTitle: "En dehors de l'écran",
      beyondItems: [
        {
          fruit: 'kaki' as const,
          label: 'Cuisine & médecine culinaire chinoise',
          detail:
            "Intérêt pour la cuisine, la médecine culinaire et la médecine chinoise, pour comprendre comment l'alimentation et les habitudes soutiennent l'équilibre.",
        },
        {
          fruit: 'fig' as const,
          label: 'Scrapbooking & loisirs créatifs',
          detail:
            'Tenir des carnets de voyage, faire du scrapbooking et des créations manuelles loin des écrans.',
        },
        {
          fruit: 'citrus' as const,
          label: 'Bénévolat & inclusion étudiante',
          detail:
            "Expérience de bénévolat en épicerie solidaire et engagement pour l'intégration et l'inclusion des étudiants internationaux.",
        },
        {
          fruit: 'kiwi' as const,
          label: 'Badminton, Taïwan & curiosité',
          detail:
            "Pratique du badminton, veille en sciences cognitives et en IA, inspiration visuelle de Taïwan et moments de concentration avec un chat noir.",
        },
      ],
    },
  },
} as const;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  private readonly _lang = signal<SiteLang>('en');
  readonly lang = this._lang.asReadonly();
  readonly ui = computed(() => UI_TEXT[this._lang()]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') {
        this._lang.set(saved);
      }
      this.document.documentElement.lang = this._lang();
    }
  }

  setLang(lang: SiteLang): void {
    this._lang.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(STORAGE_KEY, lang);
      this.document.documentElement.lang = lang;
    }
  }
}

