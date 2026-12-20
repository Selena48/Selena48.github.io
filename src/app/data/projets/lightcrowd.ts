import { ProjectData } from './project.model';

export const LIGHTCROWD_PROJECT: ProjectData = {
  slug: 'lightcrowd',
  order: 3,
  titre: 'LightCrowd : When light becomes language',
  type: 'academique',
  stamp: 'Academic',
  organisation: 'Academic Project',
  img: 'assets/companies/utc-logo.png',
  periode: '5 months (started February 2025)',
  role: 'UX Designer, Researcher, Prototyper',
  team: 'Group project: Sélèna Boullée, Mia Pellegrini, Lucas Hureaux',
  tools: ['FigJam', 'Notion', 'Google Sheets', 'Google Form', 'Figma'],
  summaryContext:
    'A connected bracelet and mobile app transforming dense concert crowds into supportive communities through universal light signals.',
  summaryResult:
    'Universal light and haptic signaling system for distress and group reconnection, refined through field interviews and concert simulations.',
  brief: {
    metrics: [
      { value: '42', label: 'Online survey respondents' },
      { value: '2 s', label: 'One-handed press to call for help, no phone needed' },
      { value: '20 min', label: 'Individual simulation test sessions' },
    ],
    challenge:
      'Help people in distress in a dense concert crowd ask for help and find their friends again, when they can neither speak up nor reach their phone.',
    did: [
      'Ran a survey, plus observations and interviews at Bercy Arena',
      'Built personas and a concert journey map',
      'Designed a light and vibration language that works for color-blind users',
      'Tested the concept in increasingly realistic concert simulations',
    ],
    result:
      'A bracelet and mobile app prototype with two modes, emergency and group reconnection, plus an adoption plan for before, during and after the show.',
    next: 'Next: clearer icons to join friends, and a tactile compass for longer distances.',
  },
  contexte: {
    paragraphs: [
      'While exploring agoraphobia, several limitations emerged: the clinical term proved too specific and narrowed our scope. Many people experience crowd-related anxiety without a formal diagnosis, so we refocused on anxiety in concert pits.',
      'At the heart of a dense human sea, calls for help can be swallowed by chaos, leaving individuals feeling isolated and invisible despite being surrounded by thousands of people.',
    ],
    keyQuestion: 'How do we transform a crowd into an attentive community?',
    metrics: [
      { value: '42', label: 'Online survey respondents' },
      { value: '145M', label: 'Tickets sold worldwide' },
      { value: '8.5%', label: 'Social anxiety prevalence' },
      { value: '20 min', label: 'Individual simulation test sessions' },
    ],
  },
  probleme: {
    lead: 'The crowd paradox: the more we gather, the more alone we feel',
    paragraphs: [
      'Facing mediatized crowd tragedies and everyday concert incidents, we saw that individuals in distress lack a clear, physical, non-verbal way to ask nearby attendees for space or locate friends once extracted.',
    ],
    points: [
      {
        title: "Can't Extract",
        description:
          "Many don't dare ask for help to exit, fearing being ignored, judged, or physically blocked.",
      },
      {
        title: "Can't Call",
        description:
          "In a compact crowd, it's often physically impossible to take out a phone to call for help.",
      },
      {
        title: "Can't Reunite",
        description:
          'After extraction, the fear of never finding friends persists; raising arms is ineffective for shorter people.',
      },
    ],
  },
  demarche: {
    lead: 'Field research at Bercy Arena, Rainbow Sheet synthesis, and realistic concert simulations',
    paragraphs: [
      'We combined a 42-respondent online survey with on-site observations and interviews with concert-goers at Bercy Arena, synthesizing findings into personas and an end-to-end concert journey map.',
      'We modeled the experience around Accessibility, Simplicity (one gesture, one meaning), and Universality: a 2-second long press activates a red animated emergency light with collective vibrations, while a group color mode helps separated friends reunite.',
      'To reduce bias found in our initial computer-based test (too much reading breaking immersion), Test 3 moved to dim lighting, concert sound, oral guidance, mobile simulation, and narrative props, evaluated systematically using a Rainbow Sheet across 20-minute individual sessions.',
    ],
    steps: [
      {
        title: 'Survey & Bercy Arena Field Interviews',
        description:
          'Captured real coping behaviors and identified loss of control and invisibility as key triggers.',
      },
      {
        title: '5-Second Storyboard Tests',
        description:
          'Validated comprehension and reassurance while surfacing concerns around signal visibility and misuse.',
      },
      {
        title: 'Accessible Light & Haptic Grammar',
        description:
          'Reserved red exclusively for emergencies, reinforced colors with animated motion for color-blind users, and added dual confirmation vibrations.',
      },
      {
        title: 'Iterative Concert Simulations (Test 2 → Test 3)',
        description:
          'Shifted from desktop reading prompts to an immersive mobile and audio simulation documented via Rainbow Sheet.',
      },
    ],
  },
  resultat: {
    lead: 'A dual-mode wearable and adoption strategy spanning before, during, and after the show',
    paragraphs: [
      'Removing sign-up friction and grounding tests in a realistic concert ambiance made participant reactions natural and emotionally rich.',
      'Testing revealed clear next iterations: improving affordance on the "Join your friends" button with clearer icons and testing a directional tactile compass for long-distance reconnection.',
    ],
    outcomes: [
      {
        title: 'Emergency Distress Mode',
        description:
          'One-handed 2-second press triggers a red pulsating light and proximity vibrations, requiring no phone in the pit.',
      },
      {
        title: 'Group Reconnection Mode',
        description:
          'Shared group colors flash across bracelets and app screens, paired with haptic proximity guidance.',
      },
      {
        title: 'Event-Wide Adoption Strategy',
        description:
          'Information via tickets and confirmation emails, staffed venue rental booths, and pre-show announcements so non-wearers recognize the signal.',
      },
    ],
    deliverables: [
      'Online survey (42 respondents) & field interviews',
      'Experience map & 2 personas',
      '5-second storyboard tests',
      'LightCrowd bracelet & mobile app prototype',
      'Rainbow Sheet usability test protocol',
    ],
  },
  deliverables: [
    { icon: 'croquis', label: 'Intent Note' },
    { icon: 'benchmark', label: 'Benchmark' },
    { icon: 'audit', label: 'Data collection' },
    { icon: 'persona', label: 'Personas' },
    { icon: 'persona', label: 'Empathy maps' },
    { icon: 'croquis', label: 'Experience Vision' },
    { icon: 'architecture', label: 'Content Mapping' },
    { icon: 'user-flow', label: 'Flow Diagrams' },
    { icon: 'croquis', label: 'Composition Sketches' },
    { icon: 'wireframe', label: 'Graphic Mockups' },
    { icon: 'wireframe', label: 'Low-Fidelity Prototype' },
    { icon: 'audit', label: 'Five-Second Test Protocol & Report' },
    { icon: 'wireframe', label: 'Low-Fi & High-Fi Prototyping' },
    { icon: 'benchmark', label: 'User Test Protocol & Report' },
    { icon: 'wireframe', label: 'Portfolio Page' },
    { icon: 'video', label: 'Presentation Video' },
  ],
  lightcrowdStory: {
    problem: {
      step: 'Problem',
      title: 'The crowd paradox: the more we gather, the more alone we feel',
      origin:
        'Tragedies like those in Seoul or Houston, and everyday concert incidents, made one thing clear to me: in a dense crowd, there is **no effective way to signal distress**.',
      points: [
        { title: "Can't Extract", text: "Many don't dare ask for help to exit, fearing being ignored, judged, or physically blocked." },
        { title: "Can't Call", text: "In a compact crowd, it's often physically impossible to take out a phone to call for help." },
        { title: "Can't Reunite", text: 'After extraction, the fear of never finding friends persists. Raising arms is ineffective for shorter people.' },
      ],
    },
    context: {
      step: 'Context',
      title: 'Concert pits, where excitement can turn to distress',
      paragraphs: [
        'We started with agoraphobia, but the term was too clinical for our scope. Many people feel **anxiety in crowds** without any diagnosis, so we broadened the topic.',
        '**Concert pits** became our context: powerful collective spaces that many know firsthand, yet where calls for help can be swallowed by chaos.',
      ],
      metrics: [
        { value: '145M', label: 'Tickets sold worldwide' },
        { value: '8.5%', label: 'Social anxiety' },
        { value: '80%', label: 'Fear-driven media' },
      ],
    },
    research: {
      step: 'User research',
      title: '42 survey responses and field research at Bercy Arena',
      paragraphs: [
        'An online survey of ((42 people)) showed us what they go through in dense crowds and how they cope. We also went to Bercy Arena for **observations and interviews** with concert-goers.',
        'From these findings, we created personas and mapped the whole concert journey, with its highs, lows and friction points.',
      ],
      alt: 'Bercy Arena in Paris, where the field research took place, with "42 participants" labels and a microphone',
      quote:
        '“Overcoming my shyness and engaging with people was a real challenge, especially while gathering information without disturbing them.”',
      findingsTitle: 'Key Findings',
      findings: [
        { title: 'Anxiety & Control', text: 'Loss of control is a primary trigger of panic.', insight: 'Design for reassurance and rapid signaling.' },
        { title: 'Visibility', text: 'Shorter users or those with mobility limitations feel invisible.', insight: 'The signal must remain visible regardless of height or position.' },
        { title: 'Communication', text: 'People rely heavily on non-verbal cues (eye contact, gestures, light).', insight: 'Light can serve as a universal language.' },
        { title: 'Willingness to Help', text: 'Strong readiness to help, but no visible or shared signal to recognize distress.', insight: 'Create a shared, collective code of empathy.' },
      ],
      questionLabel: 'Key Question',
      question: 'How do we transform a crowd into an ~~attentive~~ community?',
    },
    ideation: {
      step: 'Ideation',
      title: 'A concept built on one rule: one gesture, one meaning',
      principles: {
        title: 'Design Principles',
        text: 'We modeled the experience around six linked dimensions. A **light-based bracelet and a mobile app** form the technical core. They share information through a simple visual language, so that people feel **reassured and safe** in the crowd.',
        items: [
          { title: 'Accessibility', text: 'Usable regardless of height, mobility, or language.' },
          { title: 'Simplicity', text: 'One gesture, one meaning.' },
          { title: 'Universality', text: 'Instantly understandable in any context.' },
        ],
        alt: 'Diagram (in French) of the six dimensions on three levels: interactive and material, then informative and declarative, then social and psychological, leading to well-being and safety',
      },
      concept: {
        title: 'Test 1: users found the concept reassuring',
        paragraphs: [
          'We drew a **storyboard** of the concert experience with our two personas, then used it for **5-second tests** to check understanding, interest and limits.',
          'Overall, participants grasped the concept and found it reassuring. Some doubts remained: would the light stay visible in a concert? Would others respond? Could the system be misused?',
        ],
        alt: 'Storyboard (in French) in 16 panels: Zoé and Etienne set up their group in the app, Zoé signals distress with her bracelet, leaves the crowd, then finds her friends again',
      },
    },
    design: {
      step: 'Accessibility & aesthetic',
      title: 'A signal you can see, feel and trigger one-handed',
      accessibility: {
        title: 'Accessibility',
        items: [
          '**Red is reserved for emergencies**, to minimize cognitive load.',
          '**Animated light** supports color-blind users by adding movement to color.',
          '**Two distinct vibrations**, activation and confirmation, work under stress or in total darkness.',
          '**One hand is enough**, with no smartphone in critical moments.',
          '**Proximity vibrations** act as a tactile compass for people who cannot raise their arms.',
        ],
      },
      aesthetic: {
        title: 'Aesthetic',
        text: 'The identity draws on pop-rock concerts: deep purples, between energy and calm, and luminous tones. Small anonymous mascots stand for **each person within the crowd**.',
      },
      note: "Design is never neutral. Every technical choice carries political and ethical weight. In trying to 'save' people, we risk surveilling, controlling, or creating new forms of exclusion.",
    },
    solution: {
      step: 'Solution',
      title: 'A bracelet that speaks through light',
      overview:
        'LightCrowd is a **bracelet or badge connected to a mobile app**. It lets people communicate instantly, without words, in dense crowds.',
      tryIt: {
        label: 'Try the emergency signal: hold for 2 seconds',
        idle: 'Try it: press and hold for 2 seconds.',
        holding: 'Keep holding…',
        early: 'Released too soon: no false alarm.',
        sent: 'Red light on. People nearby feel it vibrate.',
      },
      features: [
        {
          title: 'Emergency Signal',
          text: 'A **long press** activates a pulsating red light that mimics the crowd parting to clear a path. Nearby users receive subtle vibrations and visual cues to locate and assist the person.',
          steps: '2-sec press with feedback → Red light → Collective vibrations',
          alt: 'Wrist wearing the LightCrowd bracelet with its red emergency light',
        },
        {
          title: 'Group Reconnection',
          text: "Each group chooses **its own light color**. If someone is separated, the group's bracelets flash in that color and vibrations guide everyone back together.",
          steps: 'Quick tap on the app → Group color flash → Visual location',
          alt: 'Wrist wearing the LightCrowd bracelet glowing in the purple color of the group',
        },
        {
          title: 'Mobile App',
          text: 'Before the event, the app shows the **venue map, the exits and the crowd density**. It is also where each group triggers its color.',
          alt: 'LightCrowd mobile app: venue map and group color setup, held by a hand wearing the bracelet',
        },
      ],
      question:
        'What if the emergency signal becomes a game or a spectacle? How can we keep the red light credible without being authoritarian?',
    },
    adoption: {
      step: 'Adoption strategy',
      title: 'Making the signal known to the whole crowd',
      text: 'LightCrowd only works if signals are **recognized by everyone**, even people without a bracelet. Our strategy spans the entire event.',
      steps: [
        { title: 'Before the event', text: 'Information via tickets, confirmation emails, and social media.' },
        { title: 'At the venue', text: 'Signage and a staffed rental booth for setup assistance and questions.' },
        { title: 'During the concert', text: 'Pre-show announcements reminding all attendees of the alert signal.' },
      ],
    },
    testing: {
      step: 'Prototyping & testing',
      title: 'Increasingly realistic tests',
      paragraphs: [
        'Could people reconnect with friends intuitively in a crowded, noisy place? We focused on **the quality of the experience and immersion**, not only on performance metrics.',
        'Each participant had a **20-minute session**: a simulation we observed, then an interview and ratings. A Rainbow Sheet helped us sort issues by severity and theme, and track which hypotheses held up.',
      ],
      first: {
        label: 'Test 2',
        title: 'Simulation on a computer: too artificial',
        text: 'Participants followed written instructions on a computer and handled a **paper bracelet** simulating the device.',
        findings: [
          'They often missed written cues.',
          'Switching between screen and real space broke immersion.',
          'The experience felt too artificial to gather meaningful feedback.',
        ],
        alt: 'Test 2: a participant in a dark room in front of a laptop and a projected screen',
      },
      adjustments: {
        label: 'Between the two tests',
        title: 'Adjustments: Reducing Biases',
        text: 'Too much reading, an unrealistic environment, abstract interactions: we corrected **three biases** with a more authentic setup.',
        findings: [
          'Dim lighting, music, and visual ambiance.',
          'Simulation on a mobile phone instead of a computer.',
          'Oral guidance instead of written text.',
          'Fake concert tickets and bracelet rental to create a narrative.',
        ],
      },
      second: {
        label: 'Test 3',
        title: 'Immersive simulation: more natural reactions',
        text: 'Participants stayed immersed, reacted intuitively and **could imagine using LightCrowd for real**.',
        findings: [
          'Removing sign-up steps improved engagement.',
          'The “Join your friends” button lacked affordance: we plan to use more intuitive icons (e.g. raised hand, group).',
          'Long-distance feedback needs reinforcement; a directional compass system will be tested next.',
        ],
        alt: 'Test 3: a participant holding a phone and printed documents for the simulation',
      },
    },
  },
  visuels: [
    {
      src: 'assets/thumbnails/thumbnail-lightcrowd.png',
      width: 1684,
      height: 542,
      alt: 'LightCrowd field research and synthesis overview thumbmail',
    },
  ],
  note: "Design is never neutral. Every technical choice carries political and ethical weight. In trying to 'save' people, we risk surveilling, controlling, or creating new forms of exclusion.",
  confidentiel: false,
};

