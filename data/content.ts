/**
 * ─────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text in this file; components read from it automatically.
 *  Search for "TODO" to find every placeholder you still need to fill.
 *  Tip: wrap words in **double asterisks** in any bullet point to make them bold.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Site-wide ────────────────────────────────────────────────────
export const site = {
  name: "Pal Patel",
  tagline: "CS × Business",
  subtagline: "Building things & building teams",
  description:
    "Pal Patel: Computer Science at Waterloo and Business at Laurier. Projects, hackathons, leadership and a few penguins.",
  url: "https://palpatel.vercel.app", // TODO: replace with your real domain after deploying
};

export const links = {
  linkedin: "https://www.linkedin.com/in/palpatel7722/",
  github: "https://github.com/pal-patel27?tab=repositories",
  email: "patelpal7722@gmail.com",
};

// ── Shared types ─────────────────────────────────────────────────
export type Education = {
  school: string;
  degree: string;
  detail?: string;
  expected: string;
  courses: { code: string; name: string }[];
};

export type Project = {
  name: string;
  subtitle?: string;
  dates: string;
  stack: string[];
  bullets: string[];
  /** Optional badge next to the name, e.g. "Currently building". Delete when it ships. */
  status?: string;
  link?: string;
};

export type Hackathon = {
  name: string;
  date: string;
  project: string;
  result: string;
  /** Optional one or two sentences on what you learned. */
  takeaway?: string;
  link?: string;
  placeholder?: boolean; // remove once filled in
};

export type Role = {
  org: string;
  title: string;
  location?: string;
  dates: string;
  bullets: string[];
};

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

// ── CS side ──────────────────────────────────────────────────────
export const cs = {
  label: "CS Pal",
  // Shown under "CS" on the home dashboard
  school: "University of Waterloo",
  program: "Honours Bachelor of Computer Science (BCS)",
  gradYear: "2031",
  blurb: "Code, algorithms & building products people use.",
  intro:
    "I like turning messy real-world problems into clean, working software, from functional programs in CS 135 to full-stack apps with real payments.",
  education: {
    school: "University of Waterloo",
    degree: "Bachelor of Computer Science (BCS)",
    detail: "Honours Co-op",
    expected: "Expected Sept 2031",
    courses: [
      { code: "CS 135", name: "Designing Functional Programs" },
      { code: "CS 136", name: "Elementary Algorithm Design and Data Abstraction" },
      { code: "MATH 137", name: "Calculus 1" },
    ],
  } satisfies Education as Education,

  projects: [
    {
      name: "LocalRewards",
      status: "Currently building",
      subtitle: "Shared loyalty platform for local businesses",
      dates: "Sep 2026 – Present",
      stack: ["React Native", "Next.js", "Firebase", "Stripe", "Mapbox"],
      bullets: [
        "Shared loyalty platform that lets local small businesses pool rewards to boost customer retention.",
        "Generic tracker engine on Firebase (Auth, Firestore, Cloud Functions) supporting multiple reward types without separate feature silos.",
        "Next.js business portal with Stripe subscriptions, plus a React Native consumer app with Mapbox-powered store discovery.",
      ],
    },
    {
      name: "Numberle",
      subtitle: "Number & math puzzle game",
      dates: "Jan 2026",
      stack: ["Python"],
      bullets: [
        "Wordle-inspired number game with digit- and position-based feedback.",
        "Math modes: evaluate arithmetic expressions or generate equations.",
        "Input validation, guess tracking, and win/loss logic.",
      ],
    },
  ] satisfies Project[] as Project[],

  hackathons: [
    {
      name: "FinNova Hacks",
      date: "TODO: Month YYYY", // hidden on the live site until filled in
      project: "TODO: What you built", // hidden on the live site until filled in
      result: "🏆 1st place",
      takeaway:
        "It pushed me to think more critically about how technical solutions can drive real financial impact, especially under time pressure.",
    },
    {
      name: "TODO: Hackathon name",
      date: "TODO: Month YYYY",
      project: "TODO: What you built",
      result: "TODO: Result / award",
      link: "",
      placeholder: true,
    },
    {
      name: "TODO: Hackathon name",
      date: "TODO: Month YYYY",
      project: "TODO: What you built",
      result: "TODO: Result / award",
      link: "",
      placeholder: true,
    },
  ] satisfies Hackathon[] as Hackathon[],

  skills: ["Python", "SQL", "React Native", "Next.js", "Firebase", "Stripe"],

  certifications: [
    { name: "Prompt Engineering", issuer: "IBM" },
    { name: "Python for Everybody", issuer: "University of Michigan (Coursera)" },
  ],
};

// ── Business side ────────────────────────────────────────────────
export const business = {
  label: "Business Pal",
  // Shown under "Business" on the home dashboard
  school: "Wilfrid Laurier University",
  program: "Bachelor of Business Administration (BBA)",
  gradYear: "2031",
  blurb: "Leadership, operations & building teams.",
  intro:
    "Mentoring, organizing and operating: I like building the teams, systems and events that help people show up at their best.",
  education: {
    school: "Wilfrid Laurier University",
    degree: "Bachelor of Business Administration (BBA)",
    expected: "Expected Sept 2031",
    courses: [
      { code: "ECON 120W", name: "Macroeconomics" },
      { code: "BUS 111W", name: "Financial Accounting" },
      { code: "MATH 135", name: "Algebra" },
    ],
  } satisfies Education as Education,

  stats: [
    { value: 8, prefix: "Top ", label: "international placement (DECA)" },
    { value: 2, label: "internships" },
    { value: 3000, prefix: "$", suffix: "+", label: "raised in sponsorships" },
  ] satisfies Stat[] as Stat[],

  experience: [
    {
      org: "The J Healthcare Initiative",
      title: "Operations / Technical Head",
      location: "Remote · Vancouver, BC",
      dates: "Aug 2026",
      bullets: [
        "Diagnosed operational gaps across 3 disconnected platforms in a 10+ institution, 274,000+ student chapter network.",
        "Stress-tested messaging and engagement strategies against budget, staffing and time constraints.",
        "Co-developed a standardized chapter onboarding workflow, communication policy framework and role descriptions with a 5-person team to support national expansion.",
      ],
    },
    {
      org: "Softron Tax",
      title: "Accounting Assistant",
      location: "Brampton, ON",
      dates: "Jul 2026",
      bullets: [
        "Digitized and organized 1,000+ personal and small-business financial documents.",
        "Logged financial data for 25+ clients with 100% accuracy, fully privacy-compliant.",
        "Compiled and tracked annual expense reports in Excel for tax preparation.",
      ],
    },
  ] satisfies Role[] as Role[],

  leadership: [
    {
      org: "DECA",
      title: "Trainer + Member",
      dates: "Sept 2022 – June 2026",
      bullets: [
        "Mentored 40+ members, contributing to 35+ provincial and 5 international qualifications.",
        "Designed and delivered 15+ training workshops.",
        "**Won 8th place internationally in Hospitality & Consulting**, after competing at the international level 3 times.",
      ],
    },
    {
      org: "Model United Nations",
      title: "President",
      dates: "Sept 2022 – June 2026",
      bullets: [
        "Led 60+ members and grew participation by 50% in one year.",
        "Organized and chaired 5 conferences with 50+ delegates each.",
        "Directed an 8-person executive team; tripled funding secured in one year.",
      ],
    },
    {
      org: "Hope for Homeless Hygiene",
      title: "Co-founder",
      dates: "Aug 2024 – Aug 2025",
      bullets: [
        "Co-founded a nonprofit serving 100+ individuals with hygiene kits.",
        "Recruited, trained and managed 30+ volunteers.",
        "Secured $3,000+ in sponsorships and donations from local businesses.",
      ],
    },
  ] satisfies Role[] as Role[],

  skills: [
    "Microsoft Office Suite",
    "Google Workspace",
    "Canva",
    "Public Speaking",
    "KPI Tracking",
    "Report Writing",
  ],

  certifications: [
    { name: "AODA" },
    { name: "WHMIS" },
    { name: "CPR / First Aid" },
    { name: "Excellence in Customer Service" },
  ],
};

// ── Get to Know Me ───────────────────────────────────────────────
export const about = {
  intro:
    "Outside of code and case competitions, I'm usually jumping out of planes, reading, hiking, or adding to my penguin collection. Scroll down. You're at 13,000 ft.",
};

/** Skydiving "jump log" shown on the home page skydive. Values are typical for a
 *  13,000 ft jump; change them to match your own jumps. */
export const skydiving = {
  jumps: "TODO", // your jump count, e.g. "3"
  firstJump: "TODO: where & when was your first jump?",
  log: [
    { label: "Exit altitude", value: "13,000 ft" },
    { label: "Freefall", value: "~60 sec" },
    { label: "Top speed", value: "~200 km/h" },
    { label: "Canopy opens", value: "~5,000 ft" },
  ],
};

export type FunFact = {
  emoji: string;
  front: string; // shown on the card face
  back: string; // revealed on flip
  placeholder?: boolean;
};

export const funFacts: FunFact[] = [
  {
    emoji: "🪂",
    front: "Skydiving & hiking",
    back: "I love hiking and skydiving. Next goal: getting my skydiving licence!",
  },
  {
    emoji: "✈️",
    front: "I love traveling",
    back: "Countries visited so far: India, Mexico, Australia and the United States (California, Florida, Atlanta, Pennsylvania, New York, New Jersey and Chicago).",
  },
  {
    emoji: "🌐",
    front: "Model United Nations",
    back: "President. I've been to 5+ conferences and led a chapter of 90 students.",
  },
  {
    emoji: "📚",
    front: "Reading",
    back: "I love fiction and non-fiction. Recent favourites: The Power of Your Subconscious Mind, The Let Them Theory and Atomic Habits.",
  },
  { emoji: "✨", front: "TODO: Fun fact", back: "TODO: The story behind it.", placeholder: true },
  { emoji: "✨", front: "TODO: Fun fact", back: "TODO: The story behind it.", placeholder: true },
];

export type Song = {
  artist: string;
  song: string;
  /** Optional official Spotify track URL, e.g. https://open.spotify.com/track/... */
  spotifyUrl?: string;
};

// Rotates in this order on the "Now playing" card. Add, remove or reorder freely.
// Songs still marked TODO are skipped on the live site.
export const nowOnRepeat: Song[] = [
  { artist: "Daniel Caesar", song: "Cool" },
  { artist: "Taylor Swift", song: "This Love" },
  { artist: "Frank Ocean", song: "Godspeed" },
  { artist: "Minh", song: "butterfly" },
  { artist: "Giveon", song: "World We Created" },
  { artist: "Daniel Caesar", song: "Get You" },
  { artist: "Taylor Swift", song: "Love Story" },
  { artist: "Frank Ocean", song: "White Ferrari" },
  { artist: "Minh", song: "reciprocate" },
  { artist: "Daniel Caesar", song: "Blessed" },
  { artist: "Taylor Swift", song: "Paper Rings" },
  { artist: "Frank Ocean", song: "Thinkin Bout You" },
  { artist: "Minh", song: "angelbites" },
  { artist: "Daniel Caesar", song: "Streetcar" },
  { artist: "Arijit Singh", song: "TODO: song title" },
  { artist: "Drake", song: "TODO: song title" },
];
