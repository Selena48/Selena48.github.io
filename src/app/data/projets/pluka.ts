import { ProjectData } from './project.model';

export const PLUKA_PROJECT: ProjectData = {
  slug: 'pluka',
  order: 2,
  titre: 'Pluka – Bringing Science-Based Wellness to the Public',
  type: 'entreprise',
  stamp: 'Apprenticeship',
  organisation: 'Kalya Santé',
  img: 'assets/companies/kalya-logo.png',
  periode: '2023–2025 (1.5 years apprenticeship + July 2025)',
  timeline: '6 months, during my apprenticeship',
  role: 'UX Designer, Researcher, UI Designer, Front-end Developer',
  tools: ['FigJam', 'Google Sheets', 'Google Form', 'Illustrator', 'Figma', 'Vue.js', 'Laravel'],
  summaryContext:
    'Transforming a professional clinical health app (Kalya Pro) into an accessible lifestyle web experience.',
  summaryResult:
    'From B2B expert tool to consumer-friendly health companion, backed by a 122-participant study, mascot identity and reusable components.',
  brief: {
    metrics: [
      { value: '122', label: 'Survey participants (ages 30–50)' },
      { value: '78%', label: 'Seek to improve quality of life' },
      { value: '74.8%', label: 'Condition trust on scientific evidence' },
      { value: '3', label: 'Target personas created' },
    ],
    challenge:
      'Turn Kalya Pro, a professional tool built on scientifically validated non-drug approaches, into a consumer-friendly web experience without diluting its scientific rigor.',
    did: [
      'Designed and ran a quantitative study with 122 participants',
      'Built 3 personas, journey maps and prioritized user stories',
      'Created the visual identity around a pomegranate mascot',
      'Prototyped the app with reusable components, then tested and refined it',
      'Audited heuristics, accessibility and content for desktop (July 2025)',
    ],
    result:
      'From B2B expert tool to consumer-friendly health companion, backed by a 122-participant study, mascot identity and reusable components. The most significant initiative I led at Kalya Santé, built to support investor fundraising.',
    next: 'Next: launch a web app without mandatory accounts, optimized for search visibility.',
  },
  contexte: {
    paragraphs: [
      "The solution: Pluka, a new web application integrating Kalya Pro's scientific content in a fun, dynamic, and approachable format. Key goals included making content feel like a health and lifestyle magazine, creating a playful and engaging interface, and maintaining scientific credibility.",
    ],
  },
  probleme: {
    lead: 'Bridging clinical rigor and everyday accessibility',
    paragraphs: [
      'Kalya Pro is dedicated to scientifically validated non-drug approaches (cataloging clinical studies across nutrition, micronutrition, phytotherapy, mind-body approaches, and adapted physical activity), but its original experience blocked general public adoption.',
    ],
    points: [
      {
        title: 'Not Web-Accessible',
        description:
          'The app was mobile-only, limiting discoverability through search engines and making it harder for users to explore content before downloading.',
      },
      {
        title: 'Professional Interface',
        description:
          'Designed for health professionals, not everyday users. The interface was too technical and lacked the lifestyle appeal needed to engage the general public.',
      },
      {
        title: 'Poor Online Visibility',
        description:
          'Despite scientific rigor, the platform was poorly referenced online, requiring a redesign focused on accessibility, lifestyle appeal, and search visibility.',
      },
    ],
  },
  demarche: {
    lead: 'Iterative research, visual identity, and component-driven prototyping',
    paragraphs: [
      'I designed and conducted an online quantitative study completed by 122 participants (ages 30–50, predominantly women) to understand needs, perceived necessity, and expectations around natural health solutions.',
      'Based on the findings, I created 3 personas (preventive user, user with chronic needs, parent), mapped user journeys, and prioritized user stories to guide feature development.',
      'For the visual identity, a pomegranate mascot was developed to symbolize health benefits (polyphenols, vitamin C, natural enzymes) and bring warmth to scientific authority. I structured reusable Figma components for rapid iteration, tested the prototype with users, and returned in July 2025 to run heuristic, accessibility, and desktop content audits.',
    ],
    steps: [
      {
        title: 'Quantitative Survey (122 participants)',
        description:
          'Identified quality of life as the primary driver (78%) and trust built on scientific evidence (74.8%) and personal experience (62.9%).',
      },
      {
        title: 'Personas & Journey Mapping',
        description:
          'Three target profiles guiding evidence-based content, simplified navigation, and personalized filtering.',
      },
      {
        title: 'Identity & Pomegranate Mascot',
        description:
          'Cohesive color-coded pillars, illustrations, and mascot identity bridging lifestyle warmth and clinical rigor.',
      },
      {
        title: 'Reusable Components, Prototype & Heuristic Audit',
        description:
          'High-fidelity prototyping with reusable Figma components, user feedback testing, plus July 2025 accessibility and desktop reviews.',
      },
    ],
  },
  resultat: {
    lead: 'A consumer-ready wellness companion supporting investor fundraising',
    paragraphs: [
      'The Pluka project represents the most significant initiative I led at Kalya Santé, translating a professional medical tool into a public-facing lifestyle app, combining rigorous science with accessible content, and building a credible visual identity to support investor fundraising.',
      'The next phase involves launching the web application without mandatory accounts, optimizing for search engine visibility, and continuing iterative testing.',
    ],
    outcomes: [
      {
        title: 'Research-Backed Positioning',
        description:
          'Guided experience and evidence-based filtering directly addressing information overload and contradictory online sources.',
      },
      {
        title: 'Cohesive Visual System',
        description:
          'Reusable Figma components and developer-ready structure designed with Vue.js and Laravel integration in mind.',
      },
      {
        title: 'Desktop & Accessibility Refinement',
        description:
          'Heuristic evaluation, readability/accessibility compliance review, and desktop content optimization in July 2025.',
      },
    ],
    deliverables: [
      'Quantitative study (122 respondents)',
      'Personas & user journeys',
      'Visual identity & pomegranate mascot',
      'Reusable Figma component library',
      'High-fidelity prototype',
      'Heuristic & accessibility audit',
    ],
  },
  deliverables: [
    { icon: 'audit', label: 'Background research' },
    { icon: 'audit', label: 'UX Audit (Heuristic Evaluation)' },
    { icon: 'benchmark', label: 'Benchmark' },
    { icon: 'benchmark', label: 'Quantitative survey' },
    { icon: 'persona', label: 'Personas' },
    { icon: 'persona', label: 'User case' },
    { icon: 'user-flow', label: 'Journey Map' },
    { icon: 'architecture', label: 'Content Mapping' },
    { icon: 'user-flow', label: 'User Flows' },
    { icon: 'croquis', label: 'Composition Sketches' },
    { icon: 'wireframe', label: 'Low-Fi & High-Fi Prototyping' },
    { icon: 'wireframe', label: 'Graphic Mockups' },
  ],
  plukaStory: {
    origin: {
      title: 'Project Origin',
      text: "The solution: Pluka, a new web application integrating Kalya Pro's scientific content in a fun, dynamic, and approachable format. Key goals included making content feel like a health and lifestyle magazine, creating a playful and engaging interface, and maintaining scientific credibility.",
    },
    problem: {
      step: 'Problem',
      title: 'A rigorous app, but built for professionals',
      text: 'Kalya Pro is the first and only app dedicated to **scientifically validated non-drug approaches**: nutrition, phytotherapy, physiotherapy, adapted physical activity and many more, all based on clinical studies.',
      question:
        "How can we transform a highly technical professional interface into a consumer-friendly web experience without diluting Kalya Pro's ~~scientific rigor~~?",
      points: [
        { icon: 'wireframe', title: 'Not Web-Accessible', text: 'The app was mobile-only, which made it hard to find through search engines and to explore before downloading.' },
        { icon: 'persona', title: 'Professional Interface', text: 'Designed for health professionals, it was too technical and lacked the lifestyle appeal needed to engage the general public.' },
        { icon: 'audit', title: 'Poor Online Visibility', text: 'Despite its scientific rigor, the platform was poorly referenced online. The team recognized that it needed a complete redesign and a new digital strategy.' },
      ],
    },
    research: {
      step: 'User research',
      title: '122 survey responses to understand real needs',
      paragraphs: [
        'I designed and ran an online survey with ((122 participants)) (ages 30–50, predominantly women), whether or not they were interested in natural health.',
        'The goal was to understand their needs, their expectations, and how they perceive existing natural health content.',
      ],
      alt: 'Results of the survey of 122 participants',
      findingsTitle: 'Key Findings',
      findings: [
        { title: 'Quality of Life as the Main Driver', text: 'Users primarily seek to **improve their quality of life (78%)**. They turn to Google, their personal network and social media for information.', insight: 'Design a guided experience that helps users identify suitable natural solutions aligned with their lifestyle goals.' },
        { title: 'Trust Built on Evidence and Experience', text: 'Trust depends on **scientific evidence (74.8%)** and personal experience (62.9%).', insight: 'Include verified expert content and community feedback to strengthen credibility.' },
        { title: 'Overwhelmed and Underserved', text: 'Users face **too much contradictory information**, little personalization, and struggle to evaluate whether solutions really work.', insight: 'Build a personalized recommendation system or filtering tool to simplify decision-making.' },
      ],
    },
    personas: {
      step: 'Personas & journeys',
      title: '3 personas to prioritize features',
      paragraphs: [
        'From these findings, I created **3 personas**: a preventive user, a user with chronic needs and a parent. I mapped user journeys to identify friction points, then prioritized user stories.',
        'This research oriented the design toward **evidence-based content, simplified navigation and more personalization**.',
      ],
      alt: 'User journey map and personas',
    },
    identity: {
      step: 'Visual identity',
      title: 'A pomegranate mascot to make science friendly',
      paragraphs: [
        'Several graphic proposals were merged into one cohesive brand, with color-coded pillars, a visual style, illustrations and a mascot.',
        'The mascot is **a pomegranate**, a symbol of health benefits: blood circulation, the immune system and healthy digestion.',
      ],
      highlight:
        'Mascots foster emotional connection, enhance memorability, and differentiate the brand while conveying scientific authority in a friendly, approachable way.',
      alt: 'Pluka pomegranate mascot and visual identity',
    },
    wireframing: {
      step: 'Wireframes & prototype',
      title: 'Reusable components to iterate faster',
      paragraphs: [
        'I structured **reusable components** to iterate quickly and keep the design consistent across screens, from wireframes to the high-fidelity prototype.',
        'Pluka has richer content than Kalya Pro, such as tutorials and recipes, so I ran a brief competitive analysis to refine the navigation. The prototype was then **tested and refined with user feedback**.',
      ],
      alt: 'High-fidelity mobile screens of the Pluka prototype',
    },
    iterations: {
      step: 'Audit & iterations',
      title: 'Refining the desktop version',
      paragraphs: [
        'I returned for one month in July 2025 and conducted **a heuristic audit, an accessibility review and a content review** for desktop users.',
        'The improvements that followed refined the desktop experience while keeping the playful, lifestyle-oriented identity of the app.',
      ],
      alt: 'Pluka desktop screens after the improvements',
    },
    outcome: {
      step: 'Outcome & next steps',
      title: 'A credible identity to support fundraising',
      paragraphs: [
        'Pluka is the most significant initiative I led at Kalya Santé. It translates a professional medical tool into a public-facing lifestyle app, with **a credible visual identity to support investor fundraising**.',
        'The next phase is to **launch the web application without mandatory accounts**, optimize it for search engines, and continue testing and refining the design.',
      ],
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-pluka.png',
      width: 1684,
      height: 542,
      alt: 'Pluka thumbnail',
    },
    {
      src: 'assets/image 10(2).png',
      width: 542,
      height: 278,
      alt: 'Pluka quantitative research findings summary',
    },
    {
      src: 'assets/image 10(3).png',
      width: 692,
      height: 387,
      alt: 'Three target personas and user journey map for Pluka',
    },
    {
      src: 'assets/image 10(4).png',
      width: 541,
      height: 490,
      alt: 'Pluka visual identity and pomegranate mascot exploration',
    },
    {
      src: 'assets/image 14.png',
      width: 1040,
      height: 540,
      alt: 'Pluka wireframes and high-fidelity interactive prototype screens',
    },
    {
      src: 'assets/image 15.png',
      width: 1040,
      height: 400,
      alt: 'Pluka desktop usability testing and heuristic audit improvements',
    },
  ],
  recommandation: {
    quote: [
      'I had the chance to work with Sélèna during her apprenticeship at Kalya, and her profile made an immediate impression on me. She combines creativity and technical skill in a way that is quite rare. She produces attractive mockups without ever sacrificing user experience or accessibility. What truly sets her apart is her developer mindset: her Figma work is consistently clean, easy to integrate, and built with web browsers in mind.',
    ],
    author: 'Damien Marill',
    role: 'Web & AI Developer · University Professor · Montpellier',
    relation: 'Professor',
    company: 'Kalya',
    avatar: '../../../assets/dm.png',
  },
  note: 'Mascots foster emotional connection, enhance memorability, and differentiate the brand while conveying scientific authority in a friendly, approachable way.',
  confidentiel: false,
};



