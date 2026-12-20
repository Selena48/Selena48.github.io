import { ProjectData } from './project.model';

export const DASSAULT_SYSTEMES_PROJECT_FR: ProjectData = {
  slug: 'dassault-systemes',
  order: 1,
  titre: "Apprendre à l'IA à utiliser un Design System",
  type: 'entreprise',
  stamp: 'Stage',
  organisation: 'Dassault Systèmes (DELMIA)',
  img: 'assets/companies/ds-logo.png',
  periode: '6 mois',
  timeline: '6 mois (stage)',
  role: 'UX Designer : guidelines, Design System, benchmark, expérimentation',
  team: "Équipe UX DELMIA : 7 designers en France, Pologne, Canada et États-Unis",
  tools: ['Figma', 'Figma Make', 'Figma Design Agent', 'Design System DELMIA'],
  summaryContext:
    "Structurer les expériences du Virtual Companion chez DELMIA tout en testant comment les outils génératifs accélèrent des maquettes complexes.",
  summaryResult:
    "Guidelines IA réutilisables, bibliothèque de composants GEN7 et premier indice que la documentation rend les agents plus prévisibles (précision de 0,25 à 0,75).",
  brief: {
    metrics: [
      { value: '0,25 → 0,75', label: "Précision de l'agent, sans puis avec documentation complète (exploratoire)" },
      { value: '6', label: 'Assistants IA comparés' },
      { value: '7', label: "Designers dans l'équipe UX" },
    ],
    challenge:
      "Donner aux designers une base stable pour concevoir des expériences IA, avec des délais serrés, des guidelines incomplètes et aucun accès aux utilisateurs finaux.",
    did: [
      'Audité et centralisé une documentation dispersée',
      'Rédigé des guidelines IA et construit une bibliothèque de composants GEN7',
      'Comparé 6 assistants IA dans un benchmark heuristique',
      "Testé l'effet de la documentation sur un agent Figma",
    ],
    result:
      "Des guidelines et des composants réutilisés directement sur un projet réel, Generate Process, et un premier indice que la documentation rend les agents IA plus prévisibles.",
    next: 'Prochaine étape : un Design System que les agents peuvent interroger pour répondre aux questions et auditer des maquettes.',
  },
  contexte: {
    paragraphs: [
      "DELMIA, une des marques de Dassault Systèmes, couvre les opérations industrielles. Le projet s'inscrit dans GEN7, le virage du groupe vers l'économie générative, incluant le Virtual Companion (l'assistant IA de la plateforme) et les Generative Experiences (design assisté par IA).",
      "Je n'étais pas rattachée à un seul produit. Ma mission était de construire des ressources réutilisables par toute l'équipe UX : guidelines, composants, méthodes d'évaluation et expérimentations. Mes utilisateurs étaient les designers eux-mêmes.",
    ],
    keyQuestion:
      "Comment le design UX peut-il structurer l'expérience des assistants virtuels, tout en utilisant les outils génératifs pour accélérer la production de maquettes complexes ?",
    metrics: [
      { value: '4', label: "Domaines d'opérations industrielles" },
      { value: '7', label: "Designers dans l'équipe UX" },
      { value: '4', label: 'Pays' },
      { value: '6', label: 'Mois de stage' },
    ],
  },
  probleme: {
    lead: "Concevoir des expériences IA, avec des outils IA, sur un terrain mouvant",
    paragraphs: [
      "Les designers travaillent désormais sur deux fronts en parallèle : concevoir pour l'IA (façonner l'interaction avec les assistants) et avec l'IA (utiliser des outils génératifs pour explorer et produire plus vite). Chez DELMIA, ces deux fronts se sont rejoints sur des maquettes Virtual Companion pour le COMEX, sans socle stable.",
    ],
    points: [
      {
        title: 'Sans accès utilisateurs',
        description: "Aucun accès aux utilisateurs finaux ni possibilité d'entretiens ou de tests.",
      },
      {
        title: 'Sans pouvoir attendre',
        description: 'Les maquettes COMEX avaient des échéances fermes alors que le sujet évoluait en continu.',
      },
      {
        title: 'Sans référence stable',
        description:
          "Les guidelines existantes étaient incomplètes et mélangeaient des notions comme assistant, agent et skill.",
      },
    ],
  },
  demarche: {
    lead: 'Deux pistes, un même cadre, et des expérimentations IA ciblées',
    paragraphs: [
      "Ne pouvant ni attendre la stabilisation des références ni inventer des recommandations à l'intuition, j'ai mené deux pistes en parallèle : Concevoir pour l'IA (guidelines par situation d'usage et bibliothèque GEN7 séparant composant, composition et template) et Concevoir avec l'IA (tester les outils génératifs par l'expérience).",
      "Sans accès aux utilisateurs, j'ai étudié les expériences qu'ils connaissent déjà via un benchmark heuristique de Claude, ChatGPT, Mistral, Gemini, Notion et de l'assistant interne AURA.",
      "Après un premier test montrant que Figma Make reproduisait l'aspect sans utiliser les vrais composants de la bibliothèque, j'ai monté une expérimentation ciblée avec Figma Design Agent sur le composant Tree View en faisant varier la profondeur de documentation et les exemples d'usage.",
      "Les deux pistes ont convergé sur Generate Process : cadrer et maquetter un flux extrayant un procédé industriel lié à un mBOM depuis un PDF pouvant atteindre 100 pages en 2 à 3 semaines.",
    ],
    steps: [
      {
        title: 'Audit de documentation',
        description: 'Centralisation des guidelines et ressources dispersées sur plusieurs espaces.',
      },
      {
        title: 'Parcours et user stories',
        description:
          "Reconstruction des parcours principaux autour des situations d'usage et des intentions plutôt que par liste de composants.",
      },
      {
        title: 'Benchmark heuristique & audit UI comparatif',
        description:
          'Comparaison de Claude, ChatGPT, Mistral, Gemini, Notion et AURA sur les heuristiques de confiance et la manipulation des réponses.',
      },
      {
        title: 'Expérimentation Figma Design Agent (Tree View)',
        description:
          'Mesure de la précision de configuration sur 3 essais par condition, avec et sans documentation de composant.',
      },
    ],
  },
  resultat: {
    lead: "La manière dont on structure les ressources design conditionne ce que l'IA sait en faire.",
    paragraphs: [
      "Dans l'expérience Tree View (résultats exploratoires, 3 essais par condition), la précision de configuration est passée de 0,25 sans documentation à 0,75 avec une documentation complète. L'essentiel du gain provient de l'ajout d'une documentation minimale.",
      "Les guidelines et composants se sont révélés directement réutilisables sur Generate Process, tout en mettant en lumière certaines limites : absence d'accès direct aux utilisateurs, benchmarks vite obsolètes et outils UX classiques bousculés quand une partie du raisonnement est assurée par l'IA.",
    ],
    outcomes: [
      {
        title: 'Ce qui a fonctionné',
        description:
          "Guidelines et composants GEN7 directement réutilisables sur des projets réels ; l'IA accélère l'exploration lorsqu'elle est bien cadrée et bien documentée.",
      },
      {
        title: 'Limites observées',
        description:
          "Certains comportements d'agent atteignent un plafond que la documentation ne suffit pas à lever (par exemple choisir systématiquement « middle child » sur les liens d'arborescence).",
      },
      {
        title: 'Piste suivante',
        description:
          'Évoluer vers un Design System interrogeable que les agents peuvent consulter pour répondre aux questions sur les composants et auditer des maquettes.',
      },
    ],
    deliverables: [
      'Audit de documentation',
      'Parcours et user stories',
      'Guidelines Virtual Companion',
      'Bibliothèque de composants GEN7',
      'Benchmark heuristique',
      'Audit UI comparatif',
      'Expérimentation Figma Make',
      'Expérimentation Tree View',
      'Flux utilisateur et wireframes Generate Process',
      'Parcours idéal documenté',
    ],
  },
  deliverablesHeading: 'De la recherche aux ressources : livrables',
  deliverables: [
    { icon: 'audit', label: 'Audit de documentation' },
    { icon: 'persona', label: 'Parcours et user stories' },
    { icon: 'croquis', label: 'Guidelines Virtual Companion' },
    { icon: 'wireframe', label: 'Bibliothèque de composants GEN7' },
    { icon: 'benchmark', label: 'Benchmark heuristique' },
    { icon: 'audit', label: 'Audit UI comparatif' },
    { icon: 'wireframe', label: 'Expérimentation Figma Make' },
    { icon: 'architecture', label: 'Expérimentation Tree View' },
    { icon: 'user-flow', label: 'Parcours et wireframes Generate Process' },
    { icon: 'user-flow', label: 'Parcours idéal documenté' },
  ],
  dassaultStory: {
    problem: {
      step: 'Problème',
      title: 'Concevoir pour l’IA sans référence stable',
      text: 'Les designers travaillent désormais sur deux fronts à la fois : **concevoir pour l’IA**, en façonnant la manière dont on interagit avec les assistants, et **concevoir avec l’IA**, en utilisant des outils génératifs. Chez DELMIA, une marque de Dassault Systèmes, les deux se sont rejoints dans un même projet : des maquettes du Virtual Companion pour le COMEX, sans presque rien de stable sur quoi s’appuyer.',
      points: [
        { title: 'Impossible de valider', text: 'Aucun accès aux utilisateurs finaux. Ni entretiens ni tests pour vérifier mes choix.' },
        { title: 'Impossible d’attendre', text: 'Les maquettes pour le COMEX avaient des échéances, et le sujet évoluait pendant que nous travaillions.' },
        { title: 'Impossible de se fier à la référence', text: 'Les guidelines existantes étaient incomplètes, encore en évolution, et mélangeaient des notions comme assistant, agent et skill.' },
      ],
    },
    context: {
      step: 'Contexte',
      title: 'Des ressources communes pour 7 designers dans 4 pays',
      paragraphs: [
        'DELMIA, une des marques de Dassault Systèmes, couvre les opérations industrielles. Le projet s’inscrit dans GEN7, le virage du groupe vers l’économie générative, qui comprend le **Virtual Companion**, l’assistant IA de la plateforme.',
        'Je n’étais pas rattachée à un seul produit. Ma mission était de construire **des ressources réutilisables par toute l’équipe UX** : guidelines, composants, méthodes d’évaluation et expérimentations. Mes utilisateurs étaient les designers eux-mêmes.',
      ],
      questionLabel: 'Question clé',
      question:
        'Comment le design UX peut-il structurer l’expérience des ~~assistants virtuels~~, tout en utilisant les outils génératifs pour accélérer la production de maquettes complexes ?',
      metrics: [
        { value: '4', label: 'Domaines d’opérations industrielles' },
        { value: '7', label: 'Designers dans l’équipe UX' },
        { value: '4', label: 'Pays' },
        { value: '6', label: 'Mois de stage' },
      ],
    },
    research: {
      step: 'Recherche et benchmark',
      title: 'Sans accès aux utilisateurs, étudier ce qu’ils connaissent déjà',
      note: 'Cela ne remplace pas la recherche utilisateur, mais étudier des expériences familières m’a permis de partir d’**hypothèses éclairées plutôt que de l’intuition**.',
      steps: [
        {
          title: 'Comprendre l’existant',
          text: 'Tout rassembler, puis recréer les liens entre les morceaux.',
          methods: [
            {
              icon: 'audit',
              title: 'Audit de documentation',
              text: 'Centraliser des ressources dispersées dans plusieurs espaces.',
              tags: ['Ressources Plateforme', 'Guidelines', 'Composants', 'Maquettes'],
            },
            {
              icon: 'persona',
              title: 'Parcours et user stories',
              text: 'Reconstruire les parcours principaux autour des **situations d’usage et des intentions**, pas d’une liste de composants. Chacun est relié à :',
              tags: ['Maquettes', 'Problèmes d’utilisabilité', 'Points positifs', 'Questions ouvertes'],
              images: [
                { src: 'assets/projects/dassault-systeme/user-story.png', alt: 'User story sur l’invitation d’un Virtual Companion dans une conversation, avec le flux d’interaction et deux exemples : mentionner un companion entre personnes, et un companion qui en mentionne un autre', width: 750, height: 681 },
              ],
            },
            {
              icon: 'user-flow',
              title: 'Points de décision',
              text: 'Trier ce que j’ai trouvé, puis amener les points ouverts à l’équipe Plateforme.',
              tags: ['Défini', 'Ambigu', 'Manquant', 'À arbitrer'],
              images: [
                { src: 'assets/projects/dassault-systeme/diapo-extract1.png', alt: 'Diapositive qui demande comment gérer les logos des Virtual Companions sur différents fonds, avec les ratios de contraste : une seule des quatre combinaisons testées atteint le niveau AA', width: 824, height: 475 },
                { src: 'assets/projects/dassault-systeme/diapo-extract2.png', alt: 'Diapositive qui montre deux problèmes de feedback : une étape de notation redondante à la souris, et aucune distinction entre bon et mauvais avis dans le menu tactile', width: 808, height: 466 },
              ],
            },
          ],
        },
        {
          title: 'Apprendre des autres assistants',
          text: 'Repérer les conventions et les points de friction, pas désigner un gagnant.',
          methods: [
            {
              icon: 'benchmark',
              title: 'Benchmark heuristique',
              text: '**Six assistants**, ((huit critères)) issus de la recherche sur la confiance, des heuristiques UX pour l’IA générative et de publications du secteur. La pondération diffère entre agent et assistant.',
              tags: ['Claude', 'ChatGPT', 'Mistral', 'Gemini', 'Notion', 'AURA (interne)'],
              images: [
                { src: 'assets/projects/dassault-systeme/grille-benchmark-recadree.png', alt: 'Extrait de la grille de benchmark : critères pondérés et leurs questions clés à gauche, forces et limites d’un assistant à droite', width: 692, height: 243 },
              ],
            },
            {
              icon: 'audit',
              title: 'Audit UI comparatif',
              text: 'Observer ce que chaque interface permet de faire avec ses réponses. Pour la génération de documents, le modèle idéal réunit **un vrai fichier, un aperçu sans quitter la conversation et une modification en un clic**.',
              tags: ['Consulter', 'Comprendre', 'Manipuler'],
              images: [
                {
                  src: 'assets/projects/dassault-systeme/audit.webp',
                  alt: 'Planche d’audit UI sur la génération de documents : recommandations à suivre et à éviter, puis une capture avec points positifs et négatifs pour Virtual Companion, Mistral, Claude, ChatGPT, Gemini et Notion',
                  width: 6423,
                  height: 1280,
                },
              ],
            },
          ],
        },
        {
          title: 'Partager avec l’équipe',
          text: 'Faire de cette recherche une ressource utile aux autres.',
          methods: [
            {
              icon: 'architecture',
              title: 'Une base de connaissances commune',
              text: 'Des arguments solides pour les décisions avec l’équipe Plateforme, partagés aussi avec une autre marque, SIMULIA.',
              tags: ['Orchestration des agents', 'Assistant ou agent', 'Heuristiques UX', 'Patterns d’interaction'],
            },
          ],
        },
      ],
      findingsTitle: 'Enseignements clés',
      findingsLead: 'Un problème de densité relationnelle, pas de volume',
      findingsText:
        'Certains sujets étaient absents, d’autres présents mais trop peu précisés, et **les liens entre eux rarement explicites**.',
      findings: [
        { title: 'Complétude', text: 'Certaines situations n’étaient tout simplement pas documentées.', insight: 'Il fallait construire les recommandations, pas seulement les rassembler.' },
        { title: 'Stabilité', text: 'Les guidelines et les composants changeaient encore.', insight: 'Les ressources doivent être pensées comme vivantes, pas figées.' },
        { title: 'Vocabulaire', text: 'Assistant, agent, skill et Virtual Companion étaient employés l’un pour l’autre.', insight: 'Ils impliquent des niveaux d’autonomie différents, donc des enjeux UX différents.' },
        { title: 'Relations', text: 'Un même composant apparaissait dans plusieurs contextes, sans lien explicite.', insight: 'Le périmètre d’usage de chaque composant devait être clarifié.' },
      ],
    },
    approach: {
      step: 'Démarche',
      title: 'Concevoir pour l’IA et avec l’IA, en parallèle',
      text: 'Je ne pouvais pas attendre que la référence se stabilise, et je ne voulais pas inventer des recommandations à l’intuition. J’ai donc mené deux pistes en parallèle.',
      tracks: [
        { icon: 'wireframe', title: 'Concevoir pour l’IA', text: 'Structurer l’expérience avec **des guidelines par situation d’usage** et **une bibliothèque de composants GEN7**, dont les propriétés et les variantes couvrent de nombreux états sans multiplier les composants.' },
        { icon: 'croquis', title: 'Concevoir avec l’IA', text: 'Comprendre quand les outils génératifs aident vraiment, en **les testant plutôt qu’en le supposant**.' },
      ],
    },
    library: {
      step: 'Bibliothèque de composants',
      title: 'Construire une bibliothèque utilisable',
      points: [
        { title: 'Composant, composition ou template ?', text: 'Des niveaux de granularité clairs, pour faciliter l’adoption par les designers et simplifier l’intégration technique.' },
        { title: 'Propriétés et variantes imbriquées', text: 'Des états d’affichage structurés de façon logique, pour refléter fidèlement le comportement en production.' },
      ],
      visuals: [
        {
          src: 'assets/projects/dassault-systeme/upload.png',
          alt: 'Composant d’import dans deux états : choisir un média ou rechercher, et déposer des fichiers',
          width: 820,
          height: 940,
          caption: 'Import de contenu',
        },
        {
          src: 'assets/projects/dassault-systeme/panel.png',
          alt: 'Composant panneau dans deux états : déplié et replié',
          width: 758,
          height: 622,
          caption: 'Panneau repliable',
        },
        {
          src: 'assets/projects/dassault-systeme/list-items.png',
          alt: 'Éléments de liste avec avatar ou vignette, dans leurs états par défaut, non lu, survolé et sélectionné',
          width: 1056,
          height: 676,
          caption: 'Éléments de liste',
        },
        {
          src: 'assets/projects/dassault-systeme/prompt-input.png',
          alt: 'Quatre états du champ de saisie, de vide à génération en cours, avec la mention que les réponses peuvent être inexactes',
          width: 1252,
          height: 848,
          caption: 'Champ de saisie',
        },
        {
          src: 'assets/projects/dassault-systeme/messages.png',
          alt: 'Messages de conversation de l’assistant et de l’utilisateur, remplis de texte fictif',
          width: 1940,
          height: 1512,
          caption: 'Messages',
        },
        {
          src: 'assets/projects/dassault-systeme/labels.png',
          alt: 'Trois variantes d’étiquette : claire, supprimable et foncée',
          width: 374,
          height: 136,
          caption: 'Étiquettes',
        },
      ],
    },
    experiment: {
      step: 'Expérimentation IA',
      title: 'De 0,25 à 0,75 : la documentation aide l’agent',
      paragraphs: [
        'Une première expérience avec Figma Make a vite montré une limite : l’outil pouvait s’inspirer d’une bibliothèque, mais pas utiliser ses composants, seulement les reproduire.',
        'J’ai donc changé de question : **quelles informations de notre Design System permettent à un agent de produire correctement une interface ?** J’ai monté une expérience ciblée avec le Figma Design Agent sur le composant Tree View.',
      ],
      protocolTitle: 'Le protocole',
      protocol: [
        { title: 'Composant', text: 'Tree View, avec une structure à quatre niveaux.' },
        { title: 'Variable 1', text: 'Niveau de documentation : aucune, minimale ou complète.' },
        { title: 'Variable 2', text: 'Exemple de composition : absent ou présent.' },
        { title: 'Mesure', text: '8 critères codés, 3 essais par condition. Les deux variables ont été testées séparément, sans être croisées.' },
      ],
      resultsTitle: 'Précision de configuration',
      metrics: [
        { value: '0,25', label: 'Sans documentation', image: { src: 'assets/projects/dassault-systeme/palier-0.png', alt: 'Arborescence générée sans documentation : les lignes sont presque toutes au même niveau et les liens entre elles manquent', width: 262, height: 260 } },
        { value: '0,75', label: 'Documentation complète', image: { src: 'assets/projects/dassault-systeme/palier-2.png', alt: 'Arborescence générée avec la documentation complète : niveaux décalés, liens visibles et boutons de repli', width: 251, height: 260 } },
      ],
      caption:
        'Scores médians, résultats exploratoires, trois essais par condition. L’essentiel du gain vient de l’ajout d’une documentation minimale.',
      scores: {
        title: 'Score par critère',
        note: 'Score sur 3. L’exemple a été testé avec la documentation minimale.',
        columns: ['Critère', 'Sans doc.', 'Doc. minimale', 'Doc. complète', 'Doc. minimale + exemple'],
        rows: [
          { label: 'Indentation native', values: ['0', '2', '3', '3'] },
          { label: 'Variantes des liens de l’arborescence', values: ['0', '1', '1,5', '1,5'] },
          { label: 'État du bouton de repli', values: ['0', '1', '1', '0,5'] },
          { label: 'Type branche ou feuille', values: ['2', '2', '3', '3'] },
          { label: 'Lignes = instances de Tree View', values: ['2,5', '2,5', '3', '3'] },
          { label: 'Aucun élément inventé', values: ['0,5', '2', '3', '2'] },
          { label: 'Redimensionnement conforme', values: ['1,5', '0,5', '2,5', '3'] },
          { label: 'Quatre niveaux de profondeur', values: ['1', '2', '2', '3'] },
          { label: 'Trois informations par ligne', values: ['3', '3', '3', '3'] },
        ],
      },
      learnings: [
        { icon: 'audit', title: 'La documentation rend l’agent prévisible', text: 'Détailler chaque variante fait à peine bouger le score, mais rend les résultats **bien plus constants**.' },
        { icon: 'architecture', title: 'Un plafond que la documentation ne lève pas', text: 'Pour choisir la bonne variante de lien selon la position dans l’arborescence, l’agent activait la bonne propriété, mais prenait toujours « middle child ». C’est **une limite de l’agent**, pas une lacune du Design System.' },
        { icon: 'wireframe', title: 'Un exemple donne une forme, pas une logique', text: 'Il n’a pas amélioré la précision de configuration, mais **la profondeur de l’arborescence et le dimensionnement « fill container »** étaient toujours respectés quand un exemple était présent.' },
      ],
      takeaway: 'La manière dont on structure les ressources design détermine directement ce que l’IA peut en faire.',
    },
    application: {
      step: 'Cas réel : Generate Process',
      title: 'Un projet où les deux pistes se rejoignent',
      brief:
        'Le brief : concevoir un flux qui extrait, d’un PDF pouvant atteindre une centaine de pages, **les informations nécessaires pour générer un procédé industriel** lié à un mBOM. Deux à trois semaines pour cadrer et maquetter, sans accès aux utilisateurs finaux.',
      steps: [
        'J’ai construit le parcours de ce qui pouvait être développé de façon réaliste dans ce délai.',
        'J’ai utilisé le Figma Design Agent pour explorer rapidement plusieurs pistes de wireframes.',
        'J’ai trié et retravaillé ses propositions : une matière, pas une maquette finie.',
      ],
      highlight:
        'Les guidelines et la bibliothèque ont donné un cadre à l’IA, et l’IA est devenue un moyen plus rapide d’explorer ce cadre.',
      conclusion:
        'Nous avons choisi de livrer **une version réaliste avec les ressources actuelles**, et de documenter à part le parcours idéal.',
    },
    outcome: {
      step: 'Résultats et limites',
      title: 'Des ressources réutilisables, mais des hypothèses encore à valider',
      columns: [
        {
          title: 'Ce qui a fonctionné',
          items: [
            '**Des guidelines et des composants directement réutilisables** dans des projets réels.',
            '**Une IA qui accélère l’exploration**, à condition d’être bien cadrée et bien alimentée.',
          ],
        },
        {
          title: 'Limites',
          items: [
            '**Aucun accès direct aux utilisateurs finaux** : les recommandations restent en partie des hypothèses, même éclairées par le benchmark.',
            'Les outils évoluent vite, donc certains résultats et benchmarks vieillissent rapidement.',
            'Les outils UX classiques peinent quand une partie du raisonnement est faite par l’IA : montrer seulement les actions de l’utilisateur ne suffit plus.',
          ],
        },
        {
          title: 'Prochaines étapes',
          items: [
            'Faire évoluer le Design System vers une documentation utilisable par les agents.',
            'Poursuivre les expérimentations en croisant documentation et exemples.',
            'Faire du benchmark une référence vivante et versionnée.',
          ],
        },
      ],
    },
    vision: {
      step: 'Vision',
      title: 'Où cela mène : un Design System interrogeable',
      paragraphs: [
        'Les ressources design conditionnent aussi la qualité de ce que les agents produisent. Cela ouvre la voie à **un Design System qu’un agent peut interroger** : répondre aux questions d’un designer sur les composants et les guidelines, et auditer une maquette pour signaler les écarts.',
        'Je ne l’ai pas construit pendant ces six mois. C’est la direction que ce travail indique.',
      ],
      steps: [
        {
          title: 'Aujourd’hui',
          lead: 'Guidelines, composants et connaissances',
          items: [
            'Une base que l’équipe UX peut déjà utiliser',
          ],
        },
        {
          title: 'Prochaine étape',
          lead: 'Un référentiel vivant et inter-marques',
          items: [
            'Suivre les évolutions de la Plateforme',
            'Compléter les cas agents',
            'Intégrer les retours utilisateurs',
            'Tester auprès de non-designers',
          ],
        },
        {
          title: 'À plus long terme',
          lead: 'Un Design System exploitable par un agent',
          items: [
            'Interroger les guidelines',
            'Détecter les changements dans la documentation',
            'Auditer une maquette et signaler les écarts',
          ],
        },
      ],
      closing:
        'Face à l’IA, l’enjeu n’est pas seulement d’apprendre de nouveaux outils. C’est de structurer la connaissance design qui permet aux designers comme aux agents de bien les utiliser.',
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-ds.png',
      width: 1684,
      height: 542,
      alt: 'image miniature du projet Dassault Systemes'
    },

  ],
  recommandation: {
    quote: [
      "C'est avec un réel plaisir que j'écris cette recommandation pour Sélèna, avec qui j'ai eu le privilège de travailler comme collègue et co-tuteur durant son stage. Le sujet qui lui a été confié était loin d'être trivial : intégrer l'intelligence artificielle dans notre design system de composants, tout en explorant l'IA au cœur même de nos produits. Deux fronts exigeants menés de front, avec une maîtrise qui imposait déjà le respect.",
      "Sélèna est une designer au sens plein du terme. Profondément centrée utilisateur, elle ne se contente pas d'esquisser un problème : elle le pense, le structure et le mène jusqu'à sa résolution technique. Elle est aussi à l'aise avec les méthodes de design qu'avec le développement, une combinaison rare qui fait d'elle une véritable designer-engineer.",
      "Ce qui m'a le plus frappé, c'est la rapidité de sa réflexion. En quelques jours, elle avait saisi les nuances du sujet, posé les bonnes questions et esquissé des pistes solides. Aucune période de chauffe : elle a été efficace dès le départ et l'est restée tout du long.",
      "Au-delà de ses compétences, c'était un vrai plaisir de l'avoir dans l'équipe : curieuse, généreuse de ses connaissances et déjà dotée d'une réelle maturité professionnelle. Je la recommande sans réserve.",
    ],
    author: 'Arthur Carreton',
    role: 'Lead Designer & Design System Manager · Design Engineer · Design Ops',
    relation: 'Collègue et co-tuteur',
    company: 'Dassault Systèmes',
    avatar: '../../../assets/ac.png',
  },
  note: "La manière dont nous structurons nos ressources design détermine directement ce que l'IA peut en faire.",
  confidentiel: false,
};

export const PLUKA_PROJECT_FR: ProjectData = {
  slug: 'pluka',
  order: 2,
  titre: 'Pluka : rendre la santé fondée sur la science accessible au grand public',
  type: 'entreprise',
  stamp: 'Alternance',
  organisation: 'Kalya Santé',
  img: 'assets/companies/kalya-logo.png',
  periode: '2023-2025 (1 an et demi en alternance + juillet 2025)',
  timeline: '6 mois, pendant mon alternance',
  role: 'UX Designer, Recherche, UI Designer, Développeuse Front-end',
  tools: ['FigJam', 'Google Sheets', 'Google Form', 'Illustrator', 'Figma', 'Vue.js', 'Laravel'],
  summaryContext:
    "Transformer une application clinique professionnelle (Kalya Pro) en expérience web grand public accessible.",
  summaryResult:
    "Passage d'un outil expert B2B à un compagnon santé grand public, appuyé sur une étude de 122 participants, une identité avec mascotte et des composants réutilisables.",
  brief: {
    metrics: [
      { value: '122', label: 'Participants à l’étude (30 à 50 ans)' },
      { value: '78 %', label: 'Veulent améliorer leur qualité de vie' },
      { value: '74,8 %', label: 'Fondent leur confiance sur la preuve scientifique' },
      { value: '3', label: 'Personas cibles créés' },
    ],
    challenge:
      'Transformer Kalya Pro, un outil professionnel fondé sur des approches non médicamenteuses validées scientifiquement, en une expérience web grand public, sans diluer sa rigueur scientifique.',
    did: [
      'Conçu et mené une étude quantitative auprès de 122 participants',
      'Créé 3 personas, des parcours utilisateurs et des user stories priorisées',
      'Créé l’identité visuelle autour d’une mascotte : la grenade',
      'Prototypé l’application avec des composants réutilisables, puis testé et affiné',
      'Réalisé un audit heuristique, d’accessibilité et de contenu pour le desktop (juillet 2025)',
    ],
    result:
      'D’un outil expert B2B à un compagnon santé grand public, appuyé par une étude de 122 participants, une identité à mascotte et des composants réutilisables. Le projet le plus important que j’ai mené chez Kalya Santé, conçu pour soutenir la levée de fonds.',
    next: 'Prochaine étape : lancer une application web sans compte obligatoire, optimisée pour le référencement.',
  },
  contexte: {
    paragraphs: [
      "La solution : Pluka, une nouvelle application web intégrant les contenus scientifiques de Kalya Pro dans un format dynamique, chaleureux et accessible. Les objectifs principaux étaient de rapprocher la lecture d'un magazine santé et lifestyle, de proposer une interface engageante et de préserver la crédibilité scientifique.",
    ],
  },
  probleme: {
    lead: 'Relier rigueur clinique et accessibilité du quotidien',
    paragraphs: [
      "Kalya Pro recense les approches non médicamenteuses validées scientifiquement (études cliniques en nutrition, micronutrition, phytothérapie, approches corps-esprit et activité physique adaptée), mais son expérience d'origine freinait l'adoption par le grand public.",
    ],
    points: [
      {
        title: 'Non accessible sur le web',
        description:
          "L'application existait uniquement sur mobile, limitant sa découvrabilité via les moteurs de recherche avant téléchargement.",
      },
      {
        title: 'Interface trop experte',
        description:
          'Conçue pour des professionnels de santé, avec un vocabulaire et une ergonomie jugés trop techniques pour le grand public.',
      },
      {
        title: 'Faible visibilité en ligne',
        description:
          "Malgré la rigueur scientifique, la plateforme était peu référencée, nécessitant une refonte centrée sur l'accessibilité, le lifestyle et le SEO.",
      },
    ],
  },
  demarche: {
    lead: 'Recherche itérative, identité visuelle et prototypage par composants',
    paragraphs: [
      "J'ai conçu et mené une étude quantitative en ligne auprès de 122 participants (30 à 50 ans, majoritairement des femmes) afin de comprendre leurs besoins, attentes et critères de confiance envers les solutions de santé naturelles.",
      "À partir des résultats, j'ai construit 3 personas (prévention, besoins chroniques, parent), cartographié les parcours utilisateurs et priorisé les user stories.",
      "Pour l'identité visuelle, une mascotte grenade a été développée afin d'incarner les bienfaits santé tout en rendant l'autorité scientifique chaleureuse. J'ai structuré des composants Figma réutilisables, testé le prototype auprès d'utilisateurs, puis réalisé en juillet 2025 des audits heuristiques, d'accessibilité et de contenu desktop.",
    ],
    steps: [
      {
        title: 'Étude quantitative (122 participants)',
        description:
          "Identification de la qualité de vie comme motivation principale (78 %) et d'une confiance adossée à la science (74,8 %) et à l'expérience vécue (62,9 %).",
      },
      {
        title: 'Personas et parcours utilisateurs',
        description:
          'Trois profils cibles guidant des contenus sourcés, une navigation simplifiée et des filtres personnalisés.',
      },
      {
        title: 'Identité visuelle & mascotte grenade',
        description:
          'Piliers thématiques codés par couleur, illustrations et mascotte reliant chaleur éditoriale et sérieux clinique.',
      },
      {
        title: 'Composants réutilisables, prototype & audit heuristique',
        description:
          "Prototypage haute fidélité sous Figma avec composants réutilisables, tests utilisateurs et revue d'accessibilité desktop en juillet 2025.",
      },
    ],
  },
  resultat: {
    lead: "Un compagnon bien-être grand public au service de la levée de fonds",
    paragraphs: [
      "Pluka représente le projet le plus structurant que j'ai mené chez Kalya Santé : traduire un outil médical expert en application web grand public, allier science rigoureuse et contenu accessible, et bâtir une identité crédible pour soutenir la levée de fonds.",
      "La suite prévoit l'ouverture de l'application web sans création de compte obligatoire, l'optimisation du référencement naturel et la poursuite des tests itératifs.",
    ],
    outcomes: [
      {
        title: 'Positionnement validé par la recherche',
        description:
          'Expérience guidée et filtrage sourcé répondant directement à la surcharge et aux contradictions des informations en ligne.',
      },
      {
        title: 'Système visuel cohérent',
        description:
          'Composants Figma réutilisables et structure pensée dès le design pour une intégration Vue.js et Laravel.',
      },
      {
        title: 'Affinage desktop et accessibilité',
        description:
          'Évaluation heuristique, revue de lisibilité et optimisation du contenu desktop réalisées en juillet 2025.',
      },
    ],
    deliverables: [
      'Étude quantitative (122 répondants)',
      'Personas et parcours utilisateurs',
      'Identité visuelle et mascotte grenade',
      'Bibliothèque de composants Figma réutilisables',
      'Prototype haute fidélité',
      "Audit heuristique et d'accessibilité",
    ],
  },
  deliverables: [
    { icon: 'audit', label: 'Recherche documentaire' },
    { icon: 'audit', label: 'Audit UX (évaluation heuristique)' },
    { icon: 'benchmark', label: 'Benchmark' },
    { icon: 'benchmark', label: 'Questionnaire quantitatif' },
    { icon: 'persona', label: 'Personas' },
    { icon: 'persona', label: "Cas d'usage" },
    { icon: 'user-flow', label: 'Carte de parcours' },
    { icon: 'architecture', label: 'Cartographie des contenus' },
    { icon: 'user-flow', label: 'Parcours utilisateurs' },
    { icon: 'croquis', label: 'Croquis de composition' },
    { icon: 'wireframe', label: 'Prototypage basse et haute fidélité' },
    { icon: 'wireframe', label: 'Maquettes graphiques' },
  ],
  plukaStory: {
    origin: {
      title: 'Origine du projet',
      text: 'La solution : Pluka, une nouvelle application web qui intègre le contenu scientifique de Kalya Pro dans un format ludique, dynamique et accessible. Objectifs : donner au contenu l’allure d’un magazine santé et lifestyle, créer une interface joueuse et engageante, et préserver la crédibilité scientifique.',
    },
    problem: {
      step: 'Problème',
      title: 'Une app rigoureuse, mais pensée pour les pros',
      text: 'Kalya Pro est la première et la seule application dédiée aux **approches non médicamenteuses validées scientifiquement** : nutrition, phytothérapie, kinésithérapie, activité physique adaptée et bien d’autres, le tout fondé sur des études cliniques.',
      question:
        'Comment transformer une interface professionnelle très technique en expérience web grand public, sans diluer la ~~rigueur scientifique~~ de Kalya Pro ?',
      points: [
        { icon: 'wireframe', title: 'Pas accessible sur le web', text: 'L’application n’existait que sur mobile : difficile de la trouver via les moteurs de recherche et d’explorer le contenu avant de la télécharger.' },
        { icon: 'persona', title: 'Interface professionnelle', text: 'Conçue pour les professionnels de santé, elle était trop technique et manquait de l’attrait lifestyle nécessaire pour toucher le grand public.' },
        { icon: 'audit', title: 'Faible visibilité en ligne', text: 'Malgré sa rigueur scientifique, la plateforme était mal référencée. L’équipe a compris qu’il fallait une refonte complète et une nouvelle stratégie digitale.' },
      ],
    },
    research: {
      step: 'Recherche utilisateur',
      title: '122 réponses pour comprendre les besoins',
      paragraphs: [
        'J’ai conçu et mené un questionnaire en ligne auprès de ((122 participants)) (30–50 ans, majoritairement des femmes), intéressés ou non par la santé naturelle.',
        'L’objectif : comprendre leurs besoins, leurs attentes et leur perception des contenus de santé naturelle existants.',
      ],
      alt: 'Résultats du sondage auprès de 122 participants',
      findingsTitle: 'Principaux enseignements',
      findings: [
        { title: 'La qualité de vie comme moteur principal', text: 'Les utilisateurs cherchent avant tout à **améliorer leur qualité de vie (78 %)**. Ils s’informent via Google, leur entourage et les réseaux sociaux.', insight: 'Concevoir une expérience guidée qui aide à identifier les solutions naturelles adaptées à leurs objectifs de vie.' },
        { title: 'Une confiance fondée sur les preuves et l’expérience', text: 'La confiance dépend des **preuves scientifiques (74,8 %)** et de l’expérience personnelle (62,9 %).', insight: 'Intégrer du contenu d’experts vérifié et des retours de la communauté pour renforcer la crédibilité.' },
        { title: 'Submergés et mal servis', text: 'Les utilisateurs font face à **trop d’informations contradictoires**, à peu de personnalisation, et peinent à évaluer l’efficacité réelle des solutions.', insight: 'Mettre en place un système de recommandation personnalisé ou un outil de filtrage pour simplifier la décision.' },
      ],
    },
    personas: {
      step: 'Personas et parcours',
      title: '3 personas pour prioriser les fonctionnalités',
      paragraphs: [
        'À partir de ces résultats, j’ai créé **3 personas** : un utilisateur en prévention, un utilisateur avec des besoins chroniques et un parent. J’ai cartographié les parcours pour repérer les points de friction, puis priorisé les user stories.',
        'Cette recherche a orienté la conception vers **un contenu fondé sur les preuves, une navigation simplifiée et plus de personnalisation**.',
      ],
      alt: 'Parcours utilisateur et personas',
    },
    identity: {
      step: 'Identité visuelle',
      title: 'Une mascotte grenade pour rendre la science chaleureuse',
      paragraphs: [
        'Plusieurs propositions graphiques ont été fusionnées en une marque cohérente : piliers codés par couleur, style visuel, illustrations et mascotte.',
        'La mascotte est **une grenade**, symbole de bienfaits pour la santé : circulation, système immunitaire et digestion.',
      ],
      highlight:
        'Une mascotte crée un lien émotionnel, renforce la mémorisation et distingue la marque, tout en transmettant une autorité scientifique de manière amicale et accessible.',
      alt: 'Mascotte grenade et identité visuelle de Pluka',
    },
    wireframing: {
      step: 'Wireframes et prototype',
      title: 'Des composants réutilisables pour itérer vite',
      paragraphs: [
        'J’ai structuré des **composants réutilisables** pour itérer vite et garder des écrans cohérents, des wireframes au prototype haute fidélité.',
        'Pluka propose plus de contenus que Kalya Pro (tutoriels, recettes) : j’ai donc mené une courte analyse concurrentielle pour affiner la navigation. Le prototype a ensuite été **testé et ajusté selon les retours des utilisateurs**.',
      ],
      alt: 'Écrans mobiles haute fidélité du prototype Pluka',
    },
    iterations: {
      step: 'Audit et itérations',
      title: 'Améliorer la version desktop',
      paragraphs: [
        'De retour pour un mois en juillet 2025, j’ai réalisé **un audit heuristique, une revue d’accessibilité et une revue de contenu** pour les utilisateurs desktop.',
        'Les améliorations qui ont suivi ont affiné l’expérience desktop, tout en conservant l’identité joueuse et lifestyle de l’application.',
      ],
      alt: 'Écrans desktop de Pluka après les améliorations',
    },
    outcome: {
      step: 'Résultat et suites',
      title: 'Une identité crédible pour soutenir la levée de fonds',
      paragraphs: [
        'Pluka est le projet le plus important que j’ai mené chez Kalya Santé. Il traduit un outil médical professionnel en application lifestyle grand public, avec **une identité visuelle crédible pour soutenir la levée de fonds**.',
        'La prochaine phase : **lancer l’application web sans compte obligatoire**, l’optimiser pour le référencement et poursuivre les tests et les améliorations de design.',
      ],
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-pluka.png',
      width: 1684,
      height: 542,
      alt: 'image miniature du projet Pluka'
    },
    {
      src: 'assets/image 10(2).png',
      width: 542,
      height: 278,
      alt: 'Synthèse des résultats de la recherche quantitative Pluka',
    },
    {
      src: 'assets/image 10(3).png',
      width: 692,
      height: 387,
      alt: 'Trois personas cibles et carte de parcours utilisateur pour Pluka',
    },
    {
      src: 'assets/image 10(4).png',
      width: 541,
      height: 490,
      alt: 'Identité visuelle Pluka et recherches autour de la mascotte grenade',
    },
    {
      src: 'assets/image 14.png',
      width: 1040,
      height: 540,
      alt: 'Wireframes et écrans du prototype interactif haute fidélité Pluka',
    },
    {
      src: 'assets/image 15.png',
      width: 1040,
      height: 400,
      alt: "Tests d'utilisabilité desktop et améliorations issues de l'audit heuristique Pluka",
    },
  ],
  recommandation: {
    quote: [
      "J'ai eu la chance de travailler avec Sélèna durant son alternance chez Kalya, et son profil m'a tout de suite marqué. Elle associe créativité et compétence technique d'une manière plutôt rare. Elle réalise des maquettes soignées sans jamais sacrifier l'expérience utilisateur ni l'accessibilité. Ce qui la distingue vraiment, c'est sa culture de développeuse : son travail sur Figma est toujours propre, facile à intégrer et pensé pour le navigateur.",
    ],
    author: 'Damien Marill',
    role: 'Développeur Web & IA · Professeur universitaire · Montpellier',
    relation: 'Tuteur académique',
    company: 'Kalya',
    avatar: '../../../assets/dm.png',
  },
  note: 'Les mascottes créent un lien affectif, renforcent la mémorisation et différencient la marque tout en rendant la science accessible et chaleureuse.',
  confidentiel: false,
};

export const LIGHTCROWD_PROJECT_FR: ProjectData = {
  slug: 'lightcrowd',
  order: 3,
  titre: 'LightCrowd : quand la lumière devient langage',
  type: 'academique',
  stamp: 'Académique',
  organisation: 'Projet académique',
  img: 'assets/companies/utc-logo.png',
  periode: '5 mois (débuté en février 2025)',
  role: 'UX Designer, Recherche, Prototypage',
  team: 'Projet de groupe : Sélèna Boullée, Mia Pellegrini, Lucas Hureaux',
  tools: ['FigJam', 'Notion', 'Google Sheets', 'Google Form', 'Figma'],
  summaryContext:
    "Un bracelet connecté et son application mobile pour transformer les fosses de concert en communautés solidaires grâce à des signaux lumineux universels.",
  summaryResult:
    "Système de signalisation lumineuse et haptique pour alerter en cas de malaise et retrouver son groupe, affiné par des entretiens terrain et simulations de concert.",
  brief: {
    metrics: [
      { value: '42', label: 'Répondants au questionnaire en ligne' },
      { value: '2 s', label: "D'appui à une main pour alerter, sans téléphone" },
      { value: '20 min', label: 'Sessions individuelles de simulation' },
    ],
    challenge:
      "Permettre à une personne en détresse dans une foule de concert d'appeler à l'aide et de retrouver ses amis, quand elle ne peut ni se faire entendre ni sortir son téléphone.",
    did: [
      'Mené un questionnaire, des observations et des entretiens à Bercy Arena',
      "Construit des personas et une carte d'expérience du concert",
      'Conçu un langage de lumière et de vibrations adapté aux personnes daltoniennes',
      'Testé le concept dans des simulations de concert de plus en plus réalistes',
    ],
    result:
      "Un prototype de bracelet et d'application mobile à deux modes, urgence et retrouvailles, avec une stratégie d'adoption avant, pendant et après le concert.",
    next: 'Prochaine étape : des icônes plus claires pour rejoindre ses amis et une boussole tactile à longue distance.',
  },
  contexte: {
    paragraphs: [
      "En explorant l'agoraphobie, plusieurs limites sont apparues : le terme clinique s'est révélé trop restrictif. Beaucoup de personnes ressentent de l'anxiété dans la foule sans diagnostic formel ; nous avons donc recentré le sujet sur les fosses de concert.",
      "Au cœur d'une foule dense, les appels à l'aide peuvent être couverts par le bruit, laissant les personnes en difficulté isolées et invisibles au milieu de milliers de spectateurs.",
    ],
    keyQuestion: 'Comment transformer une foule en communauté attentive ?',
    metrics: [
      { value: '42', label: 'Répondants au questionnaire en ligne' },
      { value: '145M', label: 'Billets vendus dans le monde' },
      { value: '8,5%', label: "Prévalence de l'anxiété sociale" },
      { value: '20 min', label: 'Sessions individuelles de simulation' },
    ],
  },
  probleme: {
    lead: 'Le paradoxe de la foule : plus on est nombreux, plus on se sent seul',
    paragraphs: [
      "Face aux incidents en concert, nous avons constaté que les personnes en détresse manquent d'un moyen physique, clair et non verbal pour demander de l'espace autour d'elles ou retrouver leurs amis une fois sorties.",
    ],
    points: [
      {
        title: 'Impossible de sortir',
        description:
          "Beaucoup n'osent pas demander de l'aide pour sortir par peur d'être ignorés, jugés ou bloqués physiquement.",
      },
      {
        title: "Impossible d'appeler",
        description:
          'Dans une fosse compacte, il est souvent physiquement impossible de sortir son téléphone pour prévenir.',
      },
      {
        title: 'Impossible de se retrouver',
        description:
          'Après la sortie, la crainte de ne plus retrouver ses proches persiste ; lever les bras reste inefficace pour les plus petits.',
      },
    ],
  },
  demarche: {
    lead: 'Enquête terrain à Bercy Arena, Rainbow Sheet et simulations immersives',
    paragraphs: [
      "Nous avons croisé un questionnaire en ligne (42 répondants) avec des observations et entretiens sur place à Bercy Arena, synthétisés en personas et en carte d'expérience complète.",
      "Le dispositif repose sur l'accessibilité, la simplicité (un geste, un sens) et l'universalité : un appui long de 2 secondes déclenche un signal rouge animé avec vibrations collectives, tandis qu'un mode couleur de groupe facilite les retrouvailles.",
      "Pour corriger les biais du premier test sur ordinateur (trop de lecture cassant l'immersion), le Test 3 s'est déroulé en lumière tamisée avec son de concert, consignes orales, simulation mobile et accessoires narratifs, évalué via une Rainbow Sheet sur des sessions de 20 minutes.",
    ],
    steps: [
      {
        title: 'Questionnaire & entretiens à Bercy Arena',
        description:
          "Recueil des stratégies réelles et identification de la perte de contrôle et de l'invisibilité comme déclencheurs clés.",
      },
      {
        title: 'Tests storyboard en 5 secondes',
        description:
          'Validation de la compréhension et du sentiment de réassurance, tout en identifiant les questions de visibilité et de détournement.',
      },
      {
        title: 'Langage lumineux et haptique accessible',
        description:
          'Rouge réservé exclusivement aux urgences, animation lumineuse en renfort pour les personnes daltoniennes et double vibration de confirmation.',
      },
      {
        title: 'Simulations de concert itératives (Test 2 → Test 3)',
        description:
          'Passage de consignes écrites sur ordinateur à une simulation mobile et audio immersive analysée via Rainbow Sheet.',
      },
    ],
  },
  resultat: {
    lead: "Un bracelet à deux modes et une stratégie d'adoption avant, pendant et après le concert",
    paragraphs: [
      "Supprimer la friction d'inscription et ancrer les tests dans une ambiance réaliste a rendu les réactions des participants naturelles et riches.",
      "Les tests ont dégagé les prochaines itérations : améliorer l'affordance du bouton « Rejoindre ses amis » avec des icônes plus parlantes et tester une boussole tactile directionnelle à longue distance.",
    ],
    outcomes: [
      {
        title: "Mode urgence et détresse",
        description:
          "Un appui à une main de 2 secondes déclenche une lumière rouge pulsée et des vibrations de proximité, sans sortir de téléphone.",
      },
      {
        title: 'Mode retrouvailles de groupe',
        description:
          'Couleurs partagées clignotantes entre bracelets et application, accompagnées de vibrations de proximité.',
      },
      {
        title: "Stratégie d'adoption sur site",
        description:
          'Information sur les billets et e-mails, stands de prêt à l’entrée et annonces avant le concert pour que toute la salle reconnaisse le signal.',
      },
    ],
    deliverables: [
      'Questionnaire en ligne (42 répondants) et entretiens terrain',
      "Carte d'expérience et 2 personas",
      'Tests storyboard en 5 secondes',
      'Prototype du bracelet LightCrowd et application mobile',
      "Protocole de test d'utilisabilité Rainbow Sheet",
    ],
  },
  deliverables: [
    { icon: 'croquis', label: "Note d'intention" },
    { icon: 'benchmark', label: 'Benchmark' },
    { icon: 'audit', label: 'Collecte de données' },
    { icon: 'persona', label: 'Personas' },
    { icon: 'persona', label: "Cartes d'empathie" },
    { icon: 'croquis', label: "Vision de l'expérience" },
    { icon: 'architecture', label: 'Cartographie des contenus' },
    { icon: 'user-flow', label: 'Diagrammes de flux' },
    { icon: 'croquis', label: 'Croquis de composition' },
    { icon: 'wireframe', label: 'Maquettes graphiques' },
    { icon: 'wireframe', label: 'Prototype basse fidélité' },
    { icon: 'audit', label: 'Protocole et rapport du test de 5 secondes' },
    { icon: 'wireframe', label: 'Prototypage basse et haute fidélité' },
    { icon: 'benchmark', label: 'Protocole et rapport de test utilisateur' },
    { icon: 'wireframe', label: 'Page portfolio' },
    { icon: 'video', label: 'Vidéo de présentation' },
  ],
  lightcrowdStory: {
    problem: {
      step: 'Problème',
      title: 'Le paradoxe de la foule : plus on est nombreux, plus on se sent seul',
      origin:
        'Les tragédies comme celles de Séoul ou de Houston, et les incidents quotidiens en concert, m’ont fait prendre conscience d’une chose : dans une foule dense, il n’existe **aucun moyen efficace de signaler sa détresse**.',
      points: [
        { title: 'Impossible de sortir', text: 'Beaucoup n’osent pas demander de l’aide pour sortir, par peur d’être ignorés, jugés ou bloqués physiquement.' },
        { title: 'Impossible d’appeler', text: 'Dans une foule compacte, il est souvent physiquement impossible de sortir son téléphone pour appeler à l’aide.' },
        { title: 'Impossible de se retrouver', text: 'Une fois sorti, la peur de ne jamais retrouver ses amis persiste. Lever les bras ne suffit pas pour les personnes plus petites.' },
      ],
    },
    context: {
      step: 'Contexte',
      title: 'La fosse de concert, où l’euphorie peut virer au malaise',
      paragraphs: [
        'Nous sommes partis de l’agoraphobie, mais le terme était trop clinique pour notre cadre. Beaucoup de personnes ressentent de **l’anxiété dans la foule** sans diagnostic : nous avons donc élargi le sujet.',
        '**La fosse de concert** est devenue notre contexte : un espace collectif fort, que beaucoup connaissent, mais où les appels à l’aide peuvent se noyer dans le chaos.',
      ],
      metrics: [
        { value: '145 M', label: 'De billets vendus dans le monde' },
        { value: '8,5 %', label: 'D’anxiété sociale' },
        { value: '80 %', label: 'De médias axés sur la peur' },
      ],
    },
    research: {
      step: 'Recherche utilisateur',
      title: '42 réponses et une enquête de terrain à Bercy Arena',
      paragraphs: [
        'Un questionnaire auprès de ((42 personnes)) nous a montré ce qu’elles vivent dans les foules denses et comment elles s’adaptent. Nous sommes aussi allés à Bercy Arena pour des **observations et des entretiens** avec des spectateurs.',
        'À partir de ces résultats, nous avons créé des personas et cartographié tout le parcours d’un concert, avec ses temps forts, ses creux et ses points de friction.',
      ],
      alt: 'Bercy Arena à Paris, lieu de la recherche terrain, avec des étiquettes « 42 participants » et un micro',
      quote:
        '« Surmonter ma timidité et aller vers les gens a été un vrai défi, surtout pour recueillir des informations sans les déranger. »',
      findingsTitle: 'Enseignements clés',
      findings: [
        { title: 'Anxiété et contrôle', text: 'La perte de contrôle est l’un des premiers déclencheurs de panique.', insight: 'Concevoir pour rassurer et signaler rapidement.' },
        { title: 'Visibilité', text: 'Les personnes plus petites ou à mobilité réduite se sentent invisibles.', insight: 'Le signal doit rester visible, quelles que soient la taille ou la position.' },
        { title: 'Communication', text: 'On s’appuie beaucoup sur des signes non verbaux (regard, gestes, lumière).', insight: 'La lumière peut servir de langage universel.' },
        { title: 'Envie d’aider', text: 'Une forte volonté d’aider, mais aucun signal visible ou partagé pour reconnaître la détresse.', insight: 'Créer un code d’empathie commun et collectif.' },
      ],
      questionLabel: 'Question clé',
      question: 'Comment transformer une foule en communauté ~~attentive~~ ?',
    },
    ideation: {
      step: 'Idéation',
      title: 'Un concept, une règle : un geste, un sens',
      principles: {
        title: 'Principes de design',
        text: 'Nous avons modélisé l’expérience autour de six dimensions liées entre elles. **Un bracelet lumineux et une application mobile** forment le cœur technique. Ils partagent l’information dans un langage visuel simple, pour que chacun se sente **rassuré et en sécurité** dans la foule.',
        items: [
          { title: 'Accessibilité', text: 'Utilisable quelles que soient la taille, la mobilité ou la langue.' },
          { title: 'Simplicité', text: 'Un geste, un sens.' },
          { title: 'Universalité', text: 'Compréhensible immédiatement, dans tous les contextes.' },
        ],
        alt: 'Schéma des six dimensions sur trois niveaux : interactive et matérielle, puis informative et déclarative, puis sociale et psychologique, menant au bien-être et à la sécurité',
      },
      concept: {
        title: 'Test 1 : un concept jugé rassurant',
        paragraphs: [
          'Nous avons dessiné un **storyboard** du concert avec nos deux personas, puis l’avons utilisé pour des **tests de 5 secondes**, afin d’évaluer la compréhension, l’intérêt et les limites.',
          'Dans l’ensemble, les participants ont compris le concept et l’ont trouvé rassurant. Des doutes sont restés : la lumière sera-t-elle visible en concert ? Les autres réagiront-ils ? Le système peut-il être détourné ?',
        ],
        alt: 'Storyboard en 16 cases : Zoé et Etienne configurent leur groupe dans l’application, Zoé signale un malaise avec son bracelet, sort de la foule, puis retrouve ses amis',
      },
    },
    design: {
      step: 'Accessibilité et esthétique',
      title: 'Un signal visible, tactile et utilisable d’une main',
      accessibility: {
        title: 'Accessibilité',
        items: [
          '**Le rouge est réservé aux urgences**, pour limiter la charge cognitive.',
          '**La lumière animée** aide les personnes daltoniennes en ajoutant le mouvement à la couleur.',
          '**Deux vibrations distinctes**, activation et confirmation, fonctionnent sous stress ou dans l’obscurité totale.',
          '**Une seule main suffit**, sans téléphone dans les moments critiques.',
          '**Les vibrations de proximité** servent de boussole tactile aux personnes qui ne peuvent pas lever les bras.',
        ],
      },
      aesthetic: {
        title: 'Esthétique',
        text: 'L’identité s’inspire des concerts pop-rock : des violets profonds, entre énergie et calme, et des tons lumineux. De petites mascottes anonymes représentent **chaque personne dans la foule**.',
      },
      note: 'Le design n’est jamais neutre. Chaque choix technique porte un poids politique et éthique. En voulant « sauver » les gens, on risque de surveiller, de contrôler ou de créer de nouvelles formes d’exclusion.',
    },
    solution: {
      step: 'Solution',
      title: 'Un bracelet qui parle par la lumière',
      overview:
        'LightCrowd est un **bracelet ou un badge connecté à une application mobile**. Il permet de communiquer instantanément, sans un mot, dans une foule dense.',
      tryIt: {
        label: 'Essayer le signal d’urgence : maintenir 2 secondes',
        idle: 'Essaie : maintiens le bouton 2 secondes.',
        holding: 'Continue d’appuyer…',
        early: 'Relâché trop tôt : pas de fausse alerte.',
        sent: 'Lumière rouge activée. Autour, les bracelets vibrent.',
      },
      features: [
        {
          title: 'Signal d’urgence',
          text: 'Un **appui long** active une lumière rouge pulsée, qui imite la foule s’écartant pour libérer un passage. Les personnes à proximité reçoivent de légères vibrations et des repères visuels pour localiser et aider la personne.',
          steps: 'Appui de 2 s avec retour → Lumière rouge → Vibrations collectives',
          alt: 'Poignet portant le bracelet LightCrowd avec sa lumière rouge d’urgence',
        },
        {
          title: 'Retrouvailles du groupe',
          text: 'Chaque groupe choisit **sa propre couleur**. Si quelqu’un est séparé, les bracelets du groupe clignotent dans cette couleur et des vibrations guident tout le monde.',
          steps: 'Appui rapide dans l’application → Couleur du groupe → Repérage visuel',
          alt: 'Poignet portant le bracelet LightCrowd illuminé dans la couleur violette du groupe',
        },
        {
          title: 'Application mobile',
          text: 'Avant l’événement, l’application montre **le plan de la salle, les sorties et la densité de la foule**. C’est aussi là que chaque groupe active sa couleur.',
          alt: 'Application mobile LightCrowd : plan de la salle et choix de la couleur du groupe, tenue par une main portant le bracelet',
        },
      ],
      question:
        'Et si le signal d’urgence devenait un jeu ou un spectacle ? Comment garder la lumière rouge crédible sans être autoritaire ?',
    },
    adoption: {
      step: 'Stratégie d’adoption',
      title: 'Faire connaître le signal à toute la salle',
      text: 'LightCrowd ne fonctionne que si les signaux sont **reconnus par tous**, même sans bracelet. Notre stratégie couvre tout l’événement.',
      steps: [
        { title: 'Avant l’événement', text: 'Information sur les billets, dans les e-mails de confirmation et sur les réseaux sociaux.' },
        { title: 'Sur place', text: 'Signalétique et stand de location avec une équipe pour aider à la configuration et répondre aux questions.' },
        { title: 'Pendant le concert', text: 'Annonces avant le spectacle pour rappeler à tout le public le signal d’alerte.' },
      ],
    },
    testing: {
      step: 'Prototypage et tests',
      title: 'Des tests de plus en plus réalistes',
      paragraphs: [
        'Peut-on retrouver ses amis intuitivement dans un lieu dense et bruyant ? Nous avons regardé **la qualité de l’expérience et l’immersion**, pas seulement des indicateurs de performance.',
        'Chaque participant a suivi une **session de 20 minutes** : une simulation observée, puis un entretien et des notes. Une Rainbow Sheet nous a aidés à classer les problèmes par gravité et par thème, et à suivre les hypothèses confirmées ou non.',
      ],
      first: {
        label: 'Test 2',
        title: 'Simulation sur ordinateur : trop artificielle',
        text: 'Les participants suivaient des consignes écrites sur un ordinateur et manipulaient un **bracelet en papier** qui simulait l’objet.',
        findings: [
          'Ils manquaient souvent les consignes écrites.',
          'Passer de l’écran à l’espace réel cassait l’immersion.',
          'L’expérience semblait trop artificielle pour recueillir des retours utiles.',
        ],
        alt: 'Test 2 : une personne dans une pièce sombre, devant un ordinateur portable et un écran projeté',
      },
      adjustments: {
        label: 'Entre les deux tests',
        title: 'Ajustements : réduire les biais',
        text: 'Trop de lecture, un environnement peu réaliste, des interactions abstraites : nous avons corrigé **trois biais** avec un dispositif plus authentique.',
        findings: [
          'Lumière tamisée, musique et ambiance visuelle.',
          'Simulation sur téléphone plutôt que sur ordinateur.',
          'Consignes orales plutôt qu’écrites.',
          'Faux billets de concert et location de bracelets pour créer un récit.',
        ],
      },
      second: {
        label: 'Test 3',
        title: 'Simulation immersive : des réactions plus naturelles',
        text: 'Les participants sont restés immergés, ont réagi intuitivement et **pouvaient s’imaginer utiliser LightCrowd pour de vrai**.',
        findings: [
          'Supprimer les étapes d’inscription a amélioré l’engagement.',
          'Le bouton « Rejoindre ses amis » manquait d’affordance : nous prévoyons des icônes plus intuitives (main levée, groupe).',
          'Le retour à longue distance doit être renforcé ; une boussole directionnelle sera testée ensuite.',
        ],
        alt: 'Test 3 : une personne tenant un téléphone et des documents imprimés pour la simulation',
      },
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-lightcrowd.png',
      width: 1684,
      height: 542,
      alt: 'image miniature du projet LightCrowd'
    },
  ],
  note: "Le design n'est jamais neutre. Chaque choix technique porte un poids politique et éthique : en voulant protéger, on risque aussi de surveiller ou de créer de nouvelles exclusions.",
  confidentiel: false,
};

