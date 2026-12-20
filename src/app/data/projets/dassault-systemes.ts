import { ProjectData } from './project.model';

export const DASSAULT_SYSTEMES_PROJECT: ProjectData = {
  slug: 'dassault-systemes',
  order: 1,
  titre: 'Teaching AI to use a Design System',
  type: 'entreprise',
  stamp: 'Internship',
  organisation: 'Dassault Systèmes (DELMIA)',
  img: 'assets/companies/ds-logo.png',
  periode: '6 months',
  timeline: '6 months (internship)',
  role: 'UX Designer: guidelines, Design System, benchmark, experimentation',
  team: 'DELMIA UX team: 7 designers across France, Poland, Canada, the US',
  tools: ['Figma', 'Figma Make', 'Figma Design Agent', "DELMIA's Design System"],
  summaryContext:
    'Structuring Virtual Companion experiences at DELMIA while testing how generative tools speed up complex mockups.',
  summaryResult:
    'Reusable AI guidelines, GEN7 component library, and first evidence that documentation makes agents more predictable (0.25 to 0.75 accuracy).',
  brief: {
    metrics: [
      { value: '0.25 → 0.75', label: 'Agent accuracy, without then with full documentation (exploratory)' },
      { value: '6', label: 'AI assistants compared' },
      { value: '7', label: 'Designers in the UX team' },
    ],
    challenge:
      'Give designers a stable base to design AI experiences, with tight deadlines, incomplete guidelines and no access to end users.',
    did: [
      'Audited and centralized scattered documentation',
      'Wrote AI guidelines and built a GEN7 component library',
      'Compared 6 AI assistants in a heuristic benchmark',
      'Tested how documentation changes what a Figma agent can do',
    ],
    result:
      'Guidelines and components reused directly on a real project, Generate Process, and first evidence that documentation makes AI agents more predictable.',
    next: 'Next: a Design System that agents can query to answer questions and audit mockups.',
  },
  contexte: {
    paragraphs: [
      "DELMIA, one of Dassault Systèmes' brands, covers industrial operations. The project sits within GEN7, the group's shift toward the generative economy, which includes the Virtual Companion (the platform's AI assistant) and Generative Experiences (AI-assisted design).",
      "I wasn't attached to one product. My mission was to build resources the whole UX team could reuse: guidelines, components, evaluation methods and experiments. My users were the designers themselves.",
    ],
    keyQuestion:
      'How can UX design structure the experience of virtual assistants, while using generative tools to speed up the production of complex mockups?',
    metrics: [
      { value: '4', label: 'Areas of industrial operations' },
      { value: '7', label: 'Designers in the UX team' },
      { value: '4', label: 'Countries' },
      { value: '6', label: 'Months of internship' },
    ],
  },
  probleme: {
    lead: 'Designing AI experiences, with AI tools, on shifting ground',
    paragraphs: [
      "Designers now work on two fronts at once. They design for AI, shaping how people interact with assistants, and with AI, using generative tools to explore and produce faster. At Dassault Systèmes' DELMIA, both fronts met in a single project: producing Virtual Companion mockups for the COMEX, with almost nothing stable to build on.",
    ],
    points: [
      {
        title: "Can't Validate",
        description: 'No access to end users. No interviews or tests to check my choices.',
      },
      {
        title: "Can't Wait",
        description: 'The COMEX mockups had deadlines, and the topic kept moving while we worked.',
      },
      {
        title: "Can't Rely on the Reference",
        description:
          'Existing guidelines were incomplete, still evolving, and mixed up notions like assistant, agent and skill.',
      },
    ],
  },
  demarche: {
    lead: 'Two tracks, one framework, plus targeted AI experiments',
    paragraphs: [
      "I couldn't wait for the reference to stabilize, and I wouldn't invent recommendations from intuition. So I ran two tracks in parallel: Designing for AI (guidelines by usage situation and a GEN7 component library separating component, composition and template) and Designing with AI (testing generative tools instead of assuming).",
      'With no access to users, I studied the experiences they already know through a heuristic benchmark across Claude, ChatGPT, Mistral, Gemini, Notion and the internal assistant AURA.',
      'After an initial test with Figma Make showed it could only reproduce rather than use real library components, I built a targeted experiment with the Figma Design Agent on the Tree View component, varying documentation depth and usage examples.',
      'Both tracks came together on Generate Process: scoping and mocking up a flow extracting an industrial process linked to an mBOM from a PDF of up to 100 pages in 2 to 3 weeks.',
    ],
    steps: [
      {
        title: 'Documentation Audit',
        description: 'Centralizing guidelines and resources scattered across several spaces.',
      },
      {
        title: 'Journeys & User Stories',
        description:
          'Rebuilding main journeys around usage situations and intentions rather than component lists.',
      },
      {
        title: 'Heuristic Benchmark & Comparative UI Audit',
        description:
          'Comparing Claude, ChatGPT, Mistral, Gemini, Notion and AURA on trust heuristics and response manipulation.',
      },
      {
        title: 'Figma Design Agent Experiment (Tree View)',
        description:
          'Testing configuration accuracy across 3 runs per condition with and without component documentation.',
      },
    ],
  },
  resultat: {
    lead: 'How we structure design resources directly shapes what AI can do with them.',
    paragraphs: [
      'In the Tree View experiment (exploratory results, 3 runs per condition), configuration accuracy rose from 0.25 with no documentation to 0.75 with complete documentation. Most of the gain came from adding minimal documentation.',
      'Guidelines and components proved directly reusable on Generate Process, while highlighting current limits: no direct user access, fast-aging benchmarks, and classic UX tools struggling when part of the reasoning is performed by AI.',
    ],
    outcomes: [
      {
        title: 'What Worked',
        description:
          'Guidelines and GEN7 components directly reusable in real projects; AI speeds up exploration when well framed and well fed.',
      },
      {
        title: 'Limits Observed',
        description:
          'Some agent behaviors hit a ceiling documentation cannot lift (for example always picking "middle child" on tree link variants), and no direct end-user testing was possible.',
      },
      {
        title: 'Next Direction',
        description:
          'Evolving toward a queryable Design System that agents can interrogate to answer component questions and audit mockups.',
      },
    ],
    deliverables: [
      'Documentation audit',
      'Journeys and user stories',
      'Virtual Companion guidelines',
      'GEN7 component library',
      'Heuristic benchmark',
      'Comparative UI audit',
      'Figma Make experiment',
      'Tree View experiment',
      'Generate Process user flow and wireframes',
      'Documented ideal journey',
    ],
  },
  deliverablesHeading: 'From Research to Resources: Deliverables',
  deliverables: [
    { icon: 'audit', label: 'Documentation audit' },
    { icon: 'persona', label: 'Journeys and user stories' },
    { icon: 'croquis', label: 'Virtual Companion guidelines' },
    { icon: 'wireframe', label: 'GEN7 component library' },
    { icon: 'benchmark', label: 'Heuristic benchmark' },
    { icon: 'audit', label: 'Comparative UI audit' },
    { icon: 'wireframe', label: 'Figma Make experiment' },
    { icon: 'architecture', label: 'Tree View experiment' },
    { icon: 'user-flow', label: 'Generate Process user flow and wireframes' },
    { icon: 'user-flow', label: 'Documented ideal journey' },
  ],
  dassaultStory: {
    problem: {
      step: 'Problem',
      title: 'Designing for AI without a stable reference',
      text: "Designers now work on two fronts at once: **designing for AI**, by shaping how people interact with assistants, and **designing with AI**, by using generative tools. At Dassault Systèmes' DELMIA, both met in one project: Virtual Companion mockups for the COMEX, with almost nothing stable to build on.",
      points: [
        { title: "Can't Validate", text: 'No access to end users. No interviews or tests to check my choices.' },
        { title: "Can't Wait", text: 'The COMEX mockups had deadlines, and the topic kept moving while we worked.' },
        { title: "Can't Rely on the Reference", text: 'Existing guidelines were incomplete, still evolving, and mixed up notions like assistant, agent and skill.' },
      ],
    },
    context: {
      step: 'Context',
      title: 'Shared resources for 7 designers in 4 countries',
      paragraphs: [
        "DELMIA, one of Dassault Systèmes' brands, covers industrial operations. The project is part of GEN7, the group's shift toward the generative economy, which includes the **Virtual Companion**, the platform's AI assistant.",
        "I wasn't attached to one product. My mission was to build **resources the whole UX team could reuse**: guidelines, components, evaluation methods and experiments. My users were the designers themselves.",
      ],
      questionLabel: 'Key Question',
      question:
        'How can UX design structure the experience of ~~virtual assistants~~, while using generative tools to speed up the production of complex mockups?',
      metrics: [
        { value: '4', label: 'Areas of industrial operations' },
        { value: '7', label: 'Designers in the UX team' },
        { value: '4', label: 'Countries' },
        { value: '6', label: 'Months of internship' },
      ],
    },
    research: {
      step: 'Research & benchmark',
      title: 'No access to users, so I studied what they already use',
      note: "It doesn't replace user research, but studying familiar experiences gave me **informed hypotheses instead of intuition**.",
      steps: [
        {
          title: 'Make sense of what existed',
          text: 'Bring everything together, then rebuild the links between the pieces.',
          methods: [
            {
              icon: 'audit',
              title: 'Documentation Audit',
              text: 'Centralizing resources scattered across several spaces.',
              tags: ['Platform resources', 'Guidelines', 'Components', 'Mockups'],
            },
            {
              icon: 'persona',
              title: 'Journeys & User Stories',
              text: 'Rebuilding the main journeys around **usage situations and intentions**, not a list of components. Each one is linked to:',
              tags: ['Mockups', 'Usability issues', 'Positive points', 'Open questions'],
              images: [
                { src: 'assets/projects/dassault-systeme/user-story.png', alt: 'User story about inviting a Virtual Companion into a conversation, with its interaction flow and two examples: mentioning a companion between people, and a companion mentioning another', width: 750, height: 681 },
              ],
            },
            {
              icon: 'user-flow',
              title: 'Decision Points',
              text: 'Sorting what I found, then bringing the open points to the Platform team.',
              tags: ['Defined', 'Ambiguous', 'Missing', 'To be decided'],
              images: [
                { src: 'assets/projects/dassault-systeme/diapo-extract1.png', alt: 'Slide asking how Virtual Companion logos should work on different backgrounds, with contrast ratios: only one of the four combinations tested reaches the AA level', width: 824, height: 475 },
                { src: 'assets/projects/dassault-systeme/diapo-extract2.png', alt: 'Slide showing two feedback issues: a redundant rating step with the mouse, and no distinction between good and bad ratings in the touch menu', width: 808, height: 466 },
              ],
            },
          ],
        },
        {
          title: 'Learn from other assistants',
          text: 'Identify conventions and friction points, not crown a winner.',
          methods: [
            {
              icon: 'benchmark',
              title: 'Heuristic Benchmark',
              text: '**Six assistants**, ((eight criteria)) drawn from research on trust, UX heuristics for generative AI and industry publications. Agents and assistants are weighted differently.',
              tags: ['Claude', 'ChatGPT', 'Mistral', 'Gemini', 'Notion', 'AURA (internal)'],
              images: [
                { src: 'assets/projects/dassault-systeme/grille-benchmark-recadree.png', alt: 'Extract from the benchmark grid: weighted criteria with their core questions on the left, strengths and limitations of one assistant on the right', width: 692, height: 243 },
              ],
            },
            {
              icon: 'audit',
              title: 'Comparative UI Audit',
              text: 'Observing what each interface lets users do with its responses. For document generation, the ideal pattern combines **a real file, a preview without leaving the chat, and editing in one click**.',
              tags: ['Consult', 'Understand', 'Manipulate'],
              images: [
                {
                  src: 'assets/projects/dassault-systeme/audit.webp',
                  alt: 'UI audit board on document generation: recommendations to follow and to avoid, then a screenshot with positive and negative points for Virtual Companion, Mistral, Claude, ChatGPT, Gemini and Notion',
                  width: 6423,
                  height: 1280,
                },
              ],
            },
          ],
        },
        {
          title: 'Share it with the team',
          text: 'Turn the research into something others can use.',
          methods: [
            {
              icon: 'architecture',
              title: 'A shared knowledge base',
              text: 'Solid ground to argue decisions with the Platform team, also shared with another brand, SIMULIA.',
              tags: ['Agent orchestration', 'Assistant vs. agent', 'UX heuristics', 'Interaction patterns'],
            },
          ],
        },
      ],
      findingsTitle: 'Key Findings',
      findingsLead: 'A problem of relational density, not volume',
      findingsText:
        'Some topics were missing, others were there but too vague, and **the links between them were rarely explicit**.',
      findings: [
        { title: 'Completeness', text: "Some situations simply weren't documented.", insight: 'Recommendations had to be built, not just collected.' },
        { title: 'Stability', text: 'Guidelines and components were still changing.', insight: 'Resources must be designed as living, not frozen.' },
        { title: 'Vocabulary', text: 'Assistant, agent, skill and Virtual Companion were used interchangeably.', insight: 'They imply different levels of autonomy, so different UX stakes.' },
        { title: 'Relationships', text: 'The same component appeared in several contexts with no explicit link.', insight: "Each component's scope of use needed to be made clear." },
      ],
    },
    approach: {
      step: 'Approach',
      title: 'Designing for AI and with AI, in parallel',
      text: "I couldn't wait for the reference to stabilize, and I wouldn't invent recommendations from intuition. So I ran two tracks in parallel.",
      tracks: [
        { icon: 'wireframe', title: 'Designing for AI', text: 'Structure the experience with **guidelines by usage situation** and a **GEN7 component library** whose properties and variants cover many states without multiplying components.' },
        { icon: 'croquis', title: 'Designing with AI', text: 'Understand when generative tools genuinely help, by **testing them instead of assuming**.' },
      ],
    },
    library: {
      step: 'Component library',
      title: 'Building a library people can use',
      points: [
        { title: 'Component, composition or template?', text: 'Clear levels of granularity, so designers adopt the library more easily and technical integration stays simple.' },
        { title: 'Nested properties and variants', text: 'Display states structured logically, to faithfully reflect how the interface behaves in production.' },
      ],
      visuals: [
        {
          src: 'assets/projects/dassault-systeme/upload.png',
          alt: 'Upload component in two states: choosing a media file or searching, and dropping files to load',
          width: 820,
          height: 940,
          caption: 'Content upload',
        },
        {
          src: 'assets/projects/dassault-systeme/panel.png',
          alt: 'Panel component in two states: expanded and collapsed',
          width: 758,
          height: 622,
          caption: 'Collapsible panel',
        },
        {
          src: 'assets/projects/dassault-systeme/list-items.png',
          alt: 'List items with an avatar or a thumbnail, in their default, unread, hover and selected states',
          width: 1056,
          height: 676,
          caption: 'List items',
        },
        {
          src: 'assets/projects/dassault-systeme/prompt-input.png',
          alt: 'Four states of the prompt input, from empty to generating, each with a notice that answers may be inaccurate',
          width: 1252,
          height: 848,
          caption: 'Prompt input',
        },
        {
          src: 'assets/projects/dassault-systeme/messages.png',
          alt: 'Conversation messages from the assistant and from the user, filled with placeholder text',
          width: 1940,
          height: 1512,
          caption: 'Messages',
        },
        {
          src: 'assets/projects/dassault-systeme/labels.png',
          alt: 'Three label variants: light, removable and dark',
          width: 374,
          height: 136,
          caption: 'Labels',
        },
      ],
    },
    experiment: {
      step: 'AI experiment',
      title: 'From 0.25 to 0.75: documentation helps the agent',
      paragraphs: [
        "A first experiment with Figma Make quickly showed a limit: the tool could take inspiration from a library but couldn't use its components, only reproduce them.",
        'So I changed the question: **which information in our Design System lets an agent produce an interface correctly?** I built a targeted experiment with the Figma Design Agent on the Tree View component.',
      ],
      protocolTitle: 'The protocol',
      protocol: [
        { title: 'Component', text: 'Tree View, with a four-level structure.' },
        { title: 'Variable 1', text: 'Level of documentation: none, minimal or complete.' },
        { title: 'Variable 2', text: 'Composition example: absent or present.' },
        { title: 'Measure', text: '8 coded criteria, 3 runs per condition. The two variables were tested separately, not crossed.' },
      ],
      resultsTitle: 'Configuration accuracy',
      metrics: [
        { value: '0.25', label: 'No documentation', image: { src: 'assets/projects/dassault-systeme/palier-0.png', alt: 'Tree generated without documentation: rows are almost all aligned at the same level and the links between them are missing', width: 262, height: 260 } },
        { value: '0.75', label: 'Complete documentation', image: { src: 'assets/projects/dassault-systeme/palier-2.png', alt: 'Tree generated with complete documentation: indented levels, visible links and collapse buttons', width: 251, height: 260 } },
      ],
      caption:
        'Median scores, exploratory results, three runs per condition. Most of the gain comes from adding minimal documentation.',
      scores: {
        title: 'Score by criterion',
        note: 'Score out of 3. The example was tested with minimal documentation.',
        columns: ['Criterion', 'No doc.', 'Minimal doc.', 'Complete doc.', 'Minimal doc. + example'],
        rows: [
          { label: 'Native indentation', values: ['0', '2', '3', '3'] },
          { label: 'Tree link variants', values: ['0', '1', '1.5', '1.5'] },
          { label: 'Collapse button state', values: ['0', '1', '1', '0.5'] },
          { label: 'Branch or leaf type', values: ['2', '2', '3', '3'] },
          { label: 'Rows are Tree View instances', values: ['2.5', '2.5', '3', '3'] },
          { label: 'No invented elements', values: ['0.5', '2', '3', '2'] },
          { label: 'Correct resizing', values: ['1.5', '0.5', '2.5', '3'] },
          { label: 'Four levels of depth', values: ['1', '2', '2', '3'] },
          { label: 'Three pieces of information per row', values: ['3', '3', '3', '3'] },
        ],
      },
      learnings: [
        { icon: 'audit', title: 'Documentation makes the agent predictable', text: 'Detailing every variant barely moves the score, but makes results **far more consistent**.' },
        { icon: 'architecture', title: "A ceiling the documentation can't lift", text: 'For choosing the right link variant by position in the tree, the agent activated the right property but always picked “middle child”. That is **a limit of the agent**, not a gap in the Design System.' },
        { icon: 'wireframe', title: 'An example gives a shape, not a logic', text: "It didn't improve configuration accuracy, but **tree depth and fill-container sizing** were always reached when an example was present." },
      ],
      takeaway: 'How we structure design resources directly shapes what AI can do with them.',
    },
    application: {
      step: 'Case: Generate Process',
      title: 'A real project where both tracks meet',
      brief:
        'The brief: design a flow that extracts, from a PDF of up to a hundred pages, **the information needed to generate an industrial process** linked to an mBOM. Two to three weeks to scope and mock up, with no access to end users.',
      steps: [
        'I built the user flow for what could realistically be developed in that time.',
        'I used the Figma Design Agent to explore several wireframe directions quickly.',
        'I sorted and reworked its proposals: they were material, not a finished mockup.',
      ],
      highlight:
        'The guidelines and library gave the AI a framework, and the AI became a faster way to explore that framework.',
      conclusion:
        'We chose to deliver **a realistic version with current resources**, and to document the ideal journey separately.',
    },
    outcome: {
      step: 'Results & limits',
      title: 'Resources the team can reuse, but still hypotheses to validate',
      columns: [
        {
          title: 'What Worked',
          items: [
            '**Guidelines and components directly reusable** in real projects.',
            "**AI that speeds up exploration**, as long as it's well framed and well fed.",
          ],
        },
        {
          title: 'Limits',
          items: [
            '**No direct access to end users**: recommendations remain partly hypotheses, even when informed by the benchmark.',
            'Tools evolve fast, so some results and benchmarks age quickly.',
            "Classic UX tools struggle when part of the reasoning is done by AI: showing only the user's actions is no longer enough.",
          ],
        },
        {
          title: 'Next Steps',
          items: [
            'Evolve the Design System toward documentation agents can use.',
            'Continue experimenting by crossing documentation and examples.',
            'Turn the benchmark into a living, versioned reference.',
          ],
        },
      ],
    },
    vision: {
      step: 'Vision',
      title: 'Where this leads: a queryable Design System',
      paragraphs: [
        "Design resources also condition how well agents can produce. That points to **a Design System an agent can query**: answering a designer's questions about components and guidelines, and auditing a mockup to flag deviations.",
        "I didn't build this during the six months. It's the direction the work points to.",
      ],
      steps: [
        {
          title: 'Today',
          lead: 'Guidelines, components and knowledge',
          items: [
            'A base the UX team can already use',
          ],
        },
        {
          title: 'Next step',
          lead: 'A living, cross-brand reference',
          items: [
            'Follow the Platform’s changes',
            'Complete the agent use cases',
            'Bring in user feedback',
            'Test it with non-designers',
          ],
        },
        {
          title: 'Longer term',
          lead: 'A Design System an agent can use',
          items: [
            'Query the guidelines',
            'Detect changes in the documentation',
            'Audit a mockup and flag deviations',
          ],
        },
      ],
      closing:
        "Facing AI, the challenge isn't only learning new tools. It's structuring the design knowledge that lets both designers and agents use them well.",
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-ds.png',
      width: 1684,
      height: 542,
      alt: 'Dassault Systèmes thumbnail',
    },
  ],
  recommandation: {
    quote: [
      "Sélèna is a designer in the fullest sense of the word. Deeply user-centered, she doesn't simply sketch out a problem: she thinks it through, structures it, and follows it to its technical resolution. She is as comfortable with design methods as with development, a rare combination that makes her a genuine designer-engineer, and it is precisely what allows her to take on something as complex as artificial intelligence with confidence."
    ],
    author: 'Arthur Carreton',
    role: 'Lead Designer & Design System Manager · Design Engineer · Design Ops',
    relation: 'Colleague & co-mentor',
    company: 'Dassault Systèmes',
    avatar: '../../../assets/ac.png',
  },
  note: 'How we structure design resources directly shapes what AI can do with them.',
  confidentiel: false,
};

