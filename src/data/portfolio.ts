/**
 * All site content lives in this file. Edit the values below and the UI updates.
 *
 * Icon names refer to keys in `src/components/icons.tsx`.
 * Lines marked `TODO` are drafts or guesses that you should confirm or personalise.
 */

export type IconName =
  | "python"
  | "django"
  | "cpp"
  | "go"
  | "gin"
  | "java"
  | "typescript"
  | "javascript"
  | "php"
  | "dart"
  | "flutter"
  | "html"
  | "css"
  | "mysql"
  | "postgresql"
  | "git"
  | "jupyter"
  | "architecture"
  | "github"
  | "linkedin"
  | "telegram"
  | "mail"
  | "leetcode"
  | "codeforces"
  | "hackerrank";

export type Link = {
  label: string;
  href: string;
  icon: IconName;
};

export type Skill = {
  name: string;
  icon: IconName;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: Skill[];
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  repo: string;
  live?: string;
  featured?: boolean;
};

export type Stat = { label: string; value: number; suffix?: string };

export type Platform = {
  name: string;
  handle: string;
  href: string;
  icon: IconName;
  summary: string;
  /** Leave `stats` empty to hide the counters for that platform. */
  stats: Stat[];
  /** Short badges shown instead of counters, e.g. certificates or tracks. */
  highlights?: string[];
};

export type PracticeRepo = {
  name: string;
  description: string;
  href: string;
  language: string;
};

export type Channel = Link & { value: string };

export const person = {
  name: "Natnael Yonas",
  firstName: "Natnael",
  lastName: "Yonas",
  handle: "NatiYoni",
  role: "Backend Developer & Competitive Programmer",
  location: "Ethiopia",
  // Codeforces lists the organisation as "AASTU, A2SV".
  affiliation: "AASTU, A2SV",
  avatar: "https://avatars.githubusercontent.com/u/148974950?v=4",
  email: "yonasnatnael11@gmail.com",
  tagline: "Always learning. Let's connect and grow together!",
};

export const links = {
  github: "https://github.com/NatiYoni",
  linkedin: "https://www.linkedin.com/in/natnael-yonas-13571b298/",
  telegram: "https://t.me/Nynatiyoni",
  leetcode: "https://leetcode.com/NatiYoni",
  codeforces: "https://codeforces.com/profile/NatiYoni",
  hackerrank: "https://www.hackerrank.com/profile/NatnaelYonas",
};

export const socialLinks: Link[] = [
  { label: "GitHub", href: links.github, icon: "github" },
  { label: "LinkedIn", href: links.linkedin, icon: "linkedin" },
  { label: "Telegram", href: links.telegram, icon: "telegram" },
  { label: "LeetCode", href: links.leetcode, icon: "leetcode" },
  { label: "Codeforces", href: links.codeforces, icon: "codeforces" },
  { label: "HackerRank", href: links.hackerrank, icon: "hackerrank" },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Competitive programming", href: "#competitive-programming" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  // These rotate in the hero headline. The first one is also the static
  // fallback when the visitor prefers reduced motion. Keep them short so they
  // fit on one line on a phone.
  roles: ["Full-stack developer", "Backend engineer", "Competitive programmer", "Problem solver"],
  intro:
    "I build clean, well-structured backends in Go and Django, and I keep my thinking sharp on Codeforces and LeetCode.",
  primaryCta: { label: "View projects", href: "#projects" },
  secondaryCta: { label: "Contact me", href: "#contact" },
};

/** The code shown in the hero's judge card. Keep lines under 34 characters so they fit on mobile. */
export const heroSubmission = {
  language: "GNU C++17",
  code: [
    "#include <bits/stdc++.h>",
    "using namespace std;",
    "",
    "int main() {",
    "  ios::sync_with_stdio(false);",
    "  cin.tie(nullptr);",
    "",
    '  Developer nati{"Natnael Yonas"};',
    '  nati.build({"Go", "Django"});',
    "  nati.solve(Codeforces{});",
    "  nati.solve(LeetCode{});",
    "  return 0;",
    "}",
  ],
  verdict: "Accepted",
  time: "12 ms",
  memory: "0 KB",
};

export const about = {
  title: "About",
  lede: "Backend systems by day, judge verdicts by night.",
  // TODO: personalise these paragraphs. They are drafted from your public profiles.
  paragraphs: [
    "I'm Natnael, a backend developer from Ethiopia. I like the parts of software most people never see: the data model, the API contract, the job that quietly runs at 3 a.m. Most of my recent work is in Go with Gin and Python with Django, backed by PostgreSQL or MySQL.",
    "Competitive programming is how I stay sharp. Hundreds of problems on Codeforces and LeetCode taught me to reason about complexity before writing a line of code, and to keep a well-tested toolkit. My C++ template library came out of that habit.",
    "Away from the judge, I've built an ERP for small manufacturers, a webhook delivery service in Go, a machine learning system that grades Ethiopian coffee, and an offline-first Android app for health workers. I'm happiest when a system is simple to reason about and boring to operate.",
  ],
  facts: [
    { label: "Based in", value: "Ethiopia" },
    { label: "Focus", value: "Backend systems in Go and Django" },
    { label: "Studying at", value: "AASTU, training with A2SV" }, // TODO: verify
    { label: "Open to", value: "Backend roles, internships and collaborations" }, // TODO: verify
  ],
};

export const skillsSection = {
  title: "Skills",
  lede: "The languages and tools behind the projects below.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "What I write every day, and what I reach for in contests.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cpp" },
      { name: "Go", icon: "go" },
      { name: "Java", icon: "java" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "PHP", icon: "php" },
      { name: "Dart", icon: "dart" },
    ],
  },
  {
    title: "Backend",
    description: "APIs and services that are easy to reason about.",
    skills: [
      { name: "Django", icon: "django" },
      { name: "Gin", icon: "gin" },
      { name: "Clean architecture", icon: "architecture" },
    ],
  },
  {
    title: "Mobile & frontend",
    description: "Enough to ship the whole product when a project needs it.",
    skills: [
      { name: "Flutter", icon: "flutter" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    title: "Databases & tools",
    description: "Where the data lives and how the work gets shared.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Git & GitHub", icon: "git" },
      { name: "Jupyter", icon: "jupyter" },
    ],
  },
];

export const projectsSection = {
  title: "Projects",
  lede: "Systems I've built, from an ERP to a webhook queue. Most of them run live.",
  githubLabel: "See everything on GitHub",
};

export const projects: Project[] = [
  {
    name: "StockFlow ERP",
    description:
      "ERP for small manufacturers and traders: inventory with an immutable stock ledger, purchasing and sales with approvals, production runs, double-entry accounting, PDF invoices and a live dashboard fed by PostgreSQL LISTEN/NOTIFY.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "WebSockets", "Playwright"],
    repo: "https://github.com/NatiYoni/stockflow-erp",
    live: "https://stockflow-erp-delta.vercel.app",
    featured: true,
  },
  {
    name: "Hookline",
    description:
      "Self-hostable webhook delivery in Go: signed Standard Webhooks, a Postgres-backed queue with leases, retries with backoff, dead letters and replay, integration-tested with 90% coverage. Its demo dashboard shows a flaky endpoint being retried and a dead delivery replayed.",
    tech: ["Go", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "https://github.com/NatiYoni/hookline",
  },
  {
    name: "Coffee Quality Intelligence",
    description:
      "Machine learning for Ethiopian coffee: predicts specialty cupping scores, classifies roast levels and defects from bean images and explains each prediction, behind a Go API and a Next.js app.",
    tech: ["Python", "XGBoost", "Go", "Next.js", "Computer vision"],
    repo: "https://github.com/NatiYoni/Coffee-quality-grading",
    live: "https://coffee-quality-grading.vercel.app",
  },
  {
    name: "GI Build Supply",
    description:
      "Website for a real construction-materials supplier: product catalogue for sand, gravel and aggregates, a machinery section and company pages.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repo: "https://github.com/NatiYoni/gi-build-supply",
    live: "https://gi-build-supply.vercel.app/",
  },
  {
    name: "Tena Field Assistant",
    description:
      "Offline-first Android app for community health visits: rule-based triage shared between Kotlin and Python, background sync with conflict resolution, and guidance search in English and Amharic.",
    tech: ["Kotlin", "Jetpack Compose", "Room", "FastAPI"],
    repo: "https://github.com/NatiYoni/tena-field-assistant",
  },
  {
    name: "SafeCampus",
    description:
      "Campus safety app for students: secure sign-in, real-time emergency alerts and mental-health support in a Flutter client, backed by a Go API built on Clean Architecture.",
    tech: ["Flutter", "Dart", "Go", "MongoDB"],
    repo: "https://github.com/NatiYoni/SafeCampus",
  },
  {
    name: "Competitive Programming Templates",
    description:
      "A GNU C++17 field guide for contests: 76 tested algorithm and data-structure integrations plus a reference catalogue, assembled for ETCPC-style problem sets.",
    tech: ["C++17", "Algorithms", "Data structures"],
    repo: "https://github.com/NatiYoni/Templates-Competitive-Programming",
  },
];

export const cpSection = {
  title: "Competitive programming",
  lede: "Where I practise reasoning under a time limit.",
  handlesLabel: "Open profile",
};

// Figures pulled from the public Codeforces and LeetCode APIs on 2026-09-23.
// TODO: keep these up to date, or set `stats: []` to hide a platform's counters.
export const platforms: Platform[] = [
  {
    name: "Codeforces",
    handle: "NatiYoni",
    href: links.codeforces,
    icon: "codeforces",
    summary: "Pupil, peaked at Specialist. Rated rounds most weeks since late 2024.",
    stats: [
      { label: "Problems solved", value: 563 },
      { label: "Max rating", value: 1407 },
      { label: "Rated contests", value: 97 },
    ],
  },
  {
    name: "LeetCode",
    handle: "NatiYoni",
    href: links.leetcode,
    icon: "leetcode",
    summary: "Daily practice across data structures, graphs and dynamic programming.",
    stats: [
      { label: "Problems solved", value: 682 },
      { label: "Medium", value: 370 },
      { label: "Hard", value: 53 },
    ],
  },
  {
    name: "HackerRank",
    handle: "NatnaelYonas",
    href: links.hackerrank,
    icon: "hackerrank",
    summary: "Problem-solving and Python badges, with algorithm and data structure tracks in progress.",
    // TODO: add counters here if you want them, e.g. { label: "Badges", value: 2 }.
    stats: [],
    highlights: ["Problem Solving badge", "Python badge", "Algorithms track"],
  },
];

export const practice = {
  title: "Practice in public",
  description:
    "Solutions and training material I keep on GitHub, mostly from A2SV problem sets and Codeforces rounds.",
  repos: [
    {
      name: "A2SV Competitive Programming",
      description: "Python solutions from the A2SV curriculum.",
      href: "https://github.com/NatiYoni/A2SV-Competitive-Programming",
      language: "Python",
    },
    {
      name: "Codeforces Solutions",
      description: "Accepted submissions, organised by round.",
      href: "https://github.com/NatiYoni/Codeforces-Solutions",
      language: "Python",
    },
    {
      name: "Competitive Programming Templates",
      description: "The C++17 toolkit I bring into every contest.",
      href: "https://github.com/NatiYoni/Templates-Competitive-Programming",
      language: "C++",
    },
  ] satisfies PracticeRepo[],
};

export const contact = {
  title: "Contact",
  lede: "Have a backend problem, a contest, or an idea? I'd like to hear about it.",
  emailCta: "Send an email",
  copyLabel: "Copy email address",
  copiedLabel: "Copied",
  channels: [
    { label: "Telegram", value: "@Nynatiyoni", href: links.telegram, icon: "telegram" },
    { label: "LinkedIn", value: "natnael-yonas", href: links.linkedin, icon: "linkedin" },
    { label: "GitHub", value: "NatiYoni", href: links.github, icon: "github" },
  ] satisfies Channel[],
};

export const footer = {
  builtWith: "Built with Next.js, Tailwind CSS and Motion.",
  sourceLabel: "Source on GitHub",
  sourceHref: "https://github.com/NatiYoni/portfolio",
};

export const seo = {
  title: "Natnael Yonas | Backend Developer & Competitive Programmer",
  shortTitle: "Natnael Yonas",
  description:
    "Portfolio of Natnael Yonas, a backend developer and competitive programmer from Ethiopia working with Go, Django and PostgreSQL.",
  keywords: [
    "Natnael Yonas",
    "NatiYoni",
    "backend developer",
    "competitive programmer",
    "Go",
    "Django",
    "Ethiopia",
  ],
};
