export interface ProjectScrollFeature {
  title: string;
  description: string;
}

export interface ProjectScrollItem {
  id: string;
  scrollNumber: string;
  title: string;
  tagline: string;
  status?: 'live' | 'coming-soon';
  liveUrl?: string;
  poweredBy: string;
  aesthetic: string;
  overview: string;
  shortSummary: string;
  features: ProjectScrollFeature[];
  languages: string[];
}

export const PROJECT_SCROLLS: ProjectScrollItem[] = [
  {
    id: 'creama-quill-translator',
    scrollNumber: '01',
    title: 'Creama & Quill Translator',
    tagline: 'AI Translation, Text Polishing & Multilingual Assistant',
    status: 'live',
    liveUrl: 'https://creama-quil-translator-seven.vercel.app/',
    poweredBy: 'Meta Muse Spark (Custom API)',
    aesthetic: 'Espresso & Cream Claymorphism',
    overview:
      'Creama & Quill Translator is an all-in-one AI translation and writing refinement web application designed with a warm Espresso and Cream claymorphism UI. Built from scratch and powered by Muse Spark from Meta, the app is custom-configured and integrated via API to deliver tone-aware translations, grammar correction, multi-tone rewrites, and an embedded multilingual chatbot—with local browser history storage so past translations and conversations remain immediately accessible.',
    shortSummary:
      'A claymorphic Espresso & Cream web app powered by Meta’s Muse Spark via custom API integration. Translates any-to-any across 7 languages with Formal, Casual, and Natural tones, grammar/tone text polishing, an embedded AI chatbot, and local browser history.',
    features: [
      {
        title: 'Any-to-Any Translation & Tone Control',
        description:
          'Translates across 7 distinct languages with selectable Formal, Casual, and Natural tones, including full right-to-left (RTL) layout support for Urdu.',
      },
      {
        title: 'AI Text Polisher',
        description:
          'Fixes grammar mistakes and rewrites text in multiple tones while preserving the intended meaning.',
      },
      {
        title: 'Embedded AI Chatbot',
        description:
          'Conversational assistant integrated into the workspace supporting all 7 languages.',
      },
      {
        title: 'Custom Muse Spark API Pipeline',
        description:
          "Completely configured and tuned using Meta's Muse Spark model via API for structured responses, tone control, and reliable multilingual output.",
      },
      {
        title: 'Claymorphism UI & Local History',
        description:
          'Hand-crafted tactile claymorphic interface in Espresso and Cream tones with browser-based history persistence.',
      },
    ],
    languages: [
      'English',
      'Mandarin (中文)',
      'Urdu (اردو — RTL)',
      'Irish (Gaeilge)',
      'German (Deutsch)',
      'Korean (한국어)',
      'Russian (Русский)',
    ],
  },
  {
    id: 'chat-app',
    scrollNumber: '02',
    title: 'Chat App',
    tagline: 'Real-Time Conversations — Coming Soon',
    status: 'coming-soon',
    poweredBy: 'Under Construction',
    aesthetic: 'In Active Workshop',
    overview:
      'Our busy little bees are still building and polishing this Chat App right now. Check back soon for the full launch!',
    shortSummary: 'Chat App is currently under construction and coming soon.',
    features: [],
    languages: [],
  },
];
