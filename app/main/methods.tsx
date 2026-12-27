import type { ReactNode } from "react";

export type Category = "ai" | "practice" | "technique";

export type Method = {
  slug: string; // becomes the route: /learn/<slug>
  name: string;
  category: Category;
  description: string;
  bestFor: string;
  time: string;
  icon: ReactNode;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  ai: "AI-powered",
  practice: "Practice",
  technique: "Memory technique",
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const METHODS: Method[] = [
  /* ---------- AI-powered ---------- */
  {
    slug: "ai-flashcards",
    name: "AI flashcards",
    category: "ai",
    description:
      "Paste your notes or name a topic and get a ready-made deck of cards in seconds.",
    bestFor: "Turning notes and textbooks into study material fast",
    time: "About 2 min to set up",
    icon: (
      <Icon>
        <path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
      </Icon>
    ),
  },
  {
    slug: "ai-quiz",
    name: "AI quiz",
    category: "ai",
    description:
      "Get questions written from your material, from multiple choice to short answers.",
    bestFor: "Testing yourself before an exam or presentation",
    time: "5 to 10 min",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" />
      </Icon>
    ),
  },
  {
    slug: "ai-mnemonics",
    name: "AI mnemonics",
    category: "ai",
    description:
      "Generate acronyms, rhymes and vivid images for the items you can't seem to keep.",
    bestFor: "Stubborn facts, terms and sequences",
    time: "About 3 min",
    icon: (
      <Icon>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
      </Icon>
    ),
  },
  {
    slug: "explain-it-back",
    name: "Explain it back",
    category: "ai",
    description:
      "Teach the topic to an AI that plays a curious student, then see which gaps it found.",
    bestFor: "Concepts you need to truly understand, not just recite",
    time: "10 to 15 min",
    icon: (
      <Icon>
        <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" />
      </Icon>
    ),
  },

  /* ---------- Practice ---------- */
  {
    slug: "flashcards",
    name: "Flashcards",
    category: "practice",
    description:
      "Classic two-sided cards. Answer from memory, rate yourself, and see missed cards sooner.",
    bestFor: "Vocabulary, definitions, formulas and facts",
    time: "5 to 15 min",
    icon: (
      <Icon>
        <rect x="3" y="6" width="15" height="12" rx="2" />
        <path d="M7 3h13a1 1 0 0 1 1 1v11" />
      </Icon>
    ),
  },
  {
    slug: "enumeration",
    name: "Enumeration",
    category: "practice",
    description:
      "Type every item you can recall from a list, then see what you got and what you missed.",
    bestFor: "Lists, steps, categories and sequences",
    time: "5 to 10 min",
    icon: (
      <Icon>
        <path d="M9 6h12M9 12h12M9 18h12" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </Icon>
    ),
  },
  {
    slug: "fill-in-the-blanks",
    name: "Fill in the blanks",
    category: "practice",
    description:
      "Key words are hidden in your own text. Recall each one to rebuild the passage.",
    bestFor: "Passages, quotes, definitions and processes",
    time: "5 to 10 min",
    icon: (
      <Icon>
        <path d="M4 6h16M4 12h5M15 12h5M4 18h16" />
        <path d="M10 14h4" />
      </Icon>
    ),
  },
  {
    slug: "matching",
    name: "Matching",
    category: "practice",
    description:
      "Pair terms with their meanings against the clock. A quick warm-up before deeper study.",
    bestFor: "Terms and definitions, names and facts",
    time: "2 to 5 min",
    icon: (
      <Icon>
        <circle cx="5" cy="7" r="2" />
        <circle cx="19" cy="7" r="2" />
        <circle cx="5" cy="17" r="2" />
        <circle cx="19" cy="17" r="2" />
        <path d="M7 7h10M7 17h10" />
      </Icon>
    ),
  },

  /* ---------- Memory techniques ---------- */
  {
    slug: "memory-palace",
    name: "Memory palace",
    category: "technique",
    description:
      "Place items along a route through a place you know well, then walk it in your mind to recall them.",
    bestFor: "Ordered lists, speeches and long sequences",
    time: "15 to 20 min",
    icon: (
      <Icon>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v10h14V10M10 20v-6h4v6" />
      </Icon>
    ),
  },
  {
    slug: "chunking",
    name: "Chunking",
    category: "technique",
    description:
      "Break long numbers, codes or steps into small meaningful groups that are easier to hold.",
    bestFor: "Numbers, codes, phone numbers and procedures",
    time: "5 to 10 min",
    icon: (
      <Icon>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </Icon>
    ),
  },
  {
    slug: "story-method",
    name: "Story method",
    category: "technique",
    description:
      "Link the items together in a vivid, silly story so each one leads you to the next.",
    bestFor: "Unrelated items that have to stay in order",
    time: "10 min",
    icon: (
      <Icon>
        <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" />
        <path d="M19 19v2H6" />
      </Icon>
    ),
  },
];
