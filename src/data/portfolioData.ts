export interface PageMeta {
  id: number;
  tabLabel: string;
  shortTitle: string;
  sectionKicker: string;
  pageTitle: string;
}

export interface SkillItem {
  name: string;
  focus: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export const PAGES_META: PageMeta[] = [
  {
    id: 1,
    tabLabel: '01 • Intro',
    shortTitle: 'Cover & Identity Card',
    sectionKicker: '01 · Cover & Identity',
    pageTitle: 'Muhammad Abdullah Hashmi',
  },
  {
    id: 2,
    tabLabel: '02 • Summary',
    shortTitle: 'Developer Summary',
    sectionKicker: '02 · Developer Summary',
    pageTitle: 'Full-Stack Developer & AI Application Builder',
  },
  {
    id: 3,
    tabLabel: '03 • Frontend',
    shortTitle: 'Frontend Skills',
    sectionKicker: '03 · Frontend Engineering',
    pageTitle: 'Frontend Skills & UI Craft',
  },
  {
    id: 4,
    tabLabel: '04 • Backend',
    shortTitle: 'Backend & AI Systems',
    sectionKicker: '04 · Backend & AI Systems',
    pageTitle: 'Backend Skills, Cloud & AI Integration',
  },
  {
    id: 5,
    tabLabel: '05 • Interests',
    shortTitle: 'Interests & Curiosities',
    sectionKicker: '05 · Personal Curiosities',
    pageTitle: 'Interests: Cultures, Music & Languages',
  },
  {
    id: 6,
    tabLabel: '06 • Education',
    shortTitle: 'Education & Milestones',
    sectionKicker: '06 · Academic & Spiritual Journey',
    pageTitle: 'Education & Milestones',
  },
  {
    id: 7,
    tabLabel: '07 • Contact',
    shortTitle: 'Contact & Socials',
    sectionKicker: '07 · Get In Touch',
    pageTitle: 'Contact Me',
  },
];

export const IDENTITY_CARDS = [
  {
    id: 'name',
    label: 'FULL NAME',
    value: 'Muhammad Abdullah Hashmi',
    sub: '@hashmer.dev',
    theme: 'sky' as const,
  },
  {
    id: 'age',
    label: 'AGE',
    value: '15 Years Old',
    sub: 'Born Sept 2010',
    theme: 'yellow' as const,
  },
  {
    id: 'city',
    label: 'CITY & COUNTRY',
    value: 'Lahore, Pakistan',
    sub: 'PKT (UTC+5)',
    theme: 'sky' as const,
  },
];

export const CORE_PILLARS = [
  {
    code: '01.',
    title: 'End-to-End Architecture',
    detail: 'Seamless flow from UI pixels to cloud databases.',
  },
  {
    code: '02.',
    title: 'Practical AI Integration',
    detail: 'Turning LLM APIs into structured, useful tools.',
  },
  {
    code: '03.',
    title: 'Tactile UI Polish',
    detail: 'Interfaces with warmth, clarity, and smooth motion.',
  },
];

export const FRONTEND_CATEGORIES: SkillCategory[] = [
  {
    id: 'core-web',
    title: 'Category A: Core Web Languages',
    items: [
      {
        name: 'HTML5',
        focus: 'Semantic Markup & Accessibility',
        note: 'Clean document landmarks, ARIA labels, keyboard-friendly controls, and printable page structure.',
      },
      {
        name: 'CSS3',
        focus: 'Grid, Flexbox, Custom Properties, Keyframe Animations',
        note: 'Handcrafted layout geometry, tactile paper textures, layered shadows, and fluid 3D motion.',
      },
      {
        name: 'JavaScript (ES6+)',
        focus: 'Async/Await, DOM Mastery, Modular Logic',
        note: 'Clean state synchronization, event delegation, clipboard APIs, and responsive touch interactions.',
      },
      {
        name: 'TypeScript',
        focus: 'Type-Safe Components & Interfaces',
        note: 'Predictable data contracts between UI components, API payloads, and client persistence.',
      },
    ],
  },
  {
    id: 'frameworks',
    title: 'Category B: Frameworks & Build Ecosystems',
    items: [
      {
        name: 'React',
        focus: 'Hooks, State Management, Reusable UI Systems',
        note: 'Composable component trees with clean state hooks and responsive interactive workflows.',
      },
      {
        name: 'Vite',
        focus: 'Fast Modern Bundling & Dev Workflows',
        note: 'Rapid build pipelines, asset optimization, and clean TypeScript + Tailwind bundling.',
      },
      {
        name: 'Single-File Architecture',
        focus: 'Zero-Dependency Self-Contained Web Apps',
        note: 'Portable, offline-ready HTML5 publishing and productivity tools that run anywhere without setup.',
      },
    ],
  },
  {
    id: 'styling',
    title: 'Category C: Styling Systems & Design Aesthetics',
    items: [
      {
        name: 'Tailwind CSS',
        focus: 'Rapid Utility-First Responsive Design',
        note: 'Consistent spacing scales, disciplined color systems, and mobile-first responsive grids.',
      },
      {
        name: 'UI/UX Design Systems',
        focus: 'Claymorphism, Glassmorphism, Neomorphism & Editorial Stationery Layouts',
        note: 'Crafting bespoke visual languages tailored to each product rather than generic templates.',
      },
      {
        name: 'Responsive & Mobile-First Craft',
        focus: 'Fluid typography & touch-friendly interactions',
        note: 'Generous touch targets, swipe gestures, and clean layout adaptation from 360px to 1440px+.',
      },
    ],
  },
];

export const BACKEND_CATEGORIES: SkillCategory[] = [
  {
    id: 'server-api',
    title: 'Category A: Server & API Engineering',
    items: [
      {
        name: 'Node.js',
        focus: 'Server-Side JavaScript Runtime',
        note: 'Fast asynchronous backend services, file stream handling, and API orchestration.',
      },
      {
        name: 'Express.js',
        focus: 'REST APIs, Middleware & Routing',
        note: 'Structured route handlers, request validation, and secure proxy endpoints for AI keys.',
      },
      {
        name: 'RESTful API Integration',
        focus: 'JSON Pipelines, Webhooks & Auth Flows',
        note: 'Reliable client-server contracts, error recovery, and clean loading/empty state handling.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Category B: Databases & Backend-as-a-Service',
    items: [
      {
        name: 'Firebase',
        focus: 'Authentication, Cloud Firestore, Realtime Data & Hosting',
        note: 'Secure user authentication, structured Firestore rules, and real-time document syncing.',
      },
      {
        name: 'Supabase',
        focus: 'PostgreSQL Databases, Storage Buckets & Auth',
        note: 'Relational PostgreSQL schemas, row-level security policies, and managed file storage.',
      },
      {
        name: 'Client-Side Persistence',
        focus: 'LocalStorage, IndexedDB & Offline-Ready State',
        note: 'Resilient browser-side drafts, user preferences, and instant offline continuity.',
      },
    ],
  },
  {
    id: 'ai-pipelines',
    title: 'Category C: AI Engineering & Document Automation',
    items: [
      {
        name: 'Google AI Studio & Gemini API',
        focus: 'Multimodal Prompts, Structured JSON Outputs',
        note: 'Reliable schema-constrained Gemini workflows for health triage, audit checks, and smart assistants.',
      },
      {
        name: 'OpenRouter',
        focus: 'Multi-Model LLM Routing & Fallback Systems',
        note: 'Flexible model selection and graceful fallback routing for resilient AI applications.',
      },
      {
        name: 'Document & Export Pipelines',
        focus: 'Automated PDF/DOCX Parsing, Citation Linking & A4 Print Engines',
        note: 'Turning raw uploaded documents into verified audit reports, Word exports, and board-grade A4 prints.',
      },
    ],
  },
];

export const ARCHITECTURE_NODES = [
  {
    id: 'frontend',
    label: 'Frontend UI',
    detail: 'React / HTML5 · Responsive state, accessible controls & print/export views',
  },
  {
    id: 'backend',
    label: 'Node / BaaS Auth & DB',
    detail: 'Express.js, Firebase & Supabase · Auth, validation, PostgreSQL/Firestore & storage',
  },
  {
    id: 'ai',
    label: 'Gemini / AI APIs',
    detail: 'Google Gemini & OpenRouter · Structured JSON outputs & document intelligence',
  },
];

export const INTEREST_CARDS = [
  {
    id: 'cultures',
    title: 'World Cultures & Global Traditions',
    copy: 'I love exploring the history, traditions, architecture, and everyday lifestyles of different countries around the world—understanding how diverse cultures shape creativity and perspectives.',
    accent: 'Architecture · Heritage · Everyday Traditions',
  },
  {
    id: 'music',
    title: 'Music Across Borders',
    copy: 'Music is one of my favorite ways to experience emotion and rhythm across cultures. I enjoy listening to diverse genres and melodies spanning Urdu, Hindi, English, and Punjabi fusion.',
    accent: 'Urdu · Hindi · English · Punjabi Fusion',
  },
  {
    id: 'languages',
    title: 'Languages & Linguistic Curiosity',
    copy: 'I enjoy studying and exploring different languages—including practicing conversational Mandarin Chinese alongside English, Urdu, and Punjabi—fascinated by pronunciation, scripts, and how language connects people.',
    accent: 'Mandarin Chinese · English · Urdu · Punjabi',
  },
];

export const EDUCATION_MILESTONES = [
  {
    id: 'hifz',
    step: 'Milestone 01',
    status: 'COMPLETED',
    title: 'Completed Hifz-ul-Quran',
    badge: 'Spiritual & Memorization Milestone',
    copy: 'Completed Hifz — the complete memorization of the Holy Book of Islam (the Holy Quran). Achieving Hifz built lifelong habits of deep focus, daily discipline, strong memory retention, and perseverance.',
  },
  {
    id: 'matric',
    step: 'Milestone 02',
    status: 'CURRENT • AGE 15',
    title: 'Matriculation Student',
    badge: 'Secondary School Education • Science Track',
    copy: 'Currently 15 years old and studying as a Matriculation (10th Grade Science) student in Lahore, Pakistan—balancing board exam preparation with independent full-stack web development and AI engineering.',
  },
];

export const CONTACT_LINKS = {
  githubHandle: 'github.com/hashmer-dev',
  githubUrl: 'https://github.com/hashmer-dev',
  linkedinName: 'Abdullah Hashmi',
  linkedinUrl:
    'https://www.linkedin.com/in/abdullah-hashmi-16677b432?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  email: 'hashmer.dev@gmail.com',
};
