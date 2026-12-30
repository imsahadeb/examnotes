import { POLITY_PDF_CHAPTERS } from "./learn-polity-pdf";
import { HISTORY_CHAPTERS } from "./learn-history";
import type { LearningChapter, LearningModule } from "./types";

/**
 * Default Government Exam Notes curriculum (12 core subjects).
 * Covers UPSC, SSC CGL/CHSL, IBPS/SBI Banking, RRB Railways, Defence, and State PSC.
 * Used when seeding a fresh PostgreSQL database. Existing rows are never overwritten.
 */
export const DEFAULT_LEARNING_MODULES: LearningModule[] = [
  {
    id: "mod-indian-polity",
    slug: "indian-polity-and-constitution",
    moduleNumber: 1,
    title: "Indian Polity & Constitution",
    description:
      "Historical background, Preamble, Fundamental Rights, DPSP, Parliament, Judiciary, Federalism, Constitutional Bodies, and landmark amendments.",
    accentColor: "#b91c1c",
    level: "Beginner",
    plannedChapterCount: 30,
    sortOrder: 10,
    status: "published",
  },
  {
    id: "mod-modern-history",
    slug: "modern-indian-history",
    moduleNumber: 2,
    title: "Modern Indian History",
    description:
      "Complete Modern Indian History textbook across 25 chapters — Advent of Europeans, Carnatic Wars, Plassey & Buxar, Mysore & Maratha Wars, British Policies, Reforms, Freedom Struggle, Independence, and Governor-Generals.",
    accentColor: "#1e3a8a",
    level: "Beginner",
    plannedChapterCount: 25,
    sortOrder: 20,
    status: "published",
  },
  {
    id: "mod-geography",
    slug: "indian-and-world-geography",
    moduleNumber: 3,
    title: "Indian & World Geography",
    description:
      "Physiography of India, river systems, monsoon, soils, agriculture, mineral resources, climate zones, oceans, and key map locations.",
    accentColor: "#047857",
    level: "Beginner",
    plannedChapterCount: 12,
    sortOrder: 30,
    status: "published",
  },
  {
    id: "mod-indian-economy",
    slug: "indian-economy",
    moduleNumber: 4,
    title: "Indian Economy",
    description:
      "National income, inflation, RBI monetary policy, banking reforms, fiscal policy, Union Budget, WTO, Five-Year Plans, and NITI Aayog.",
    accentColor: "#1d4ed8",
    level: "Intermediate",
    plannedChapterCount: 12,
    sortOrder: 40,
    status: "published",
  },
  {
    id: "mod-general-science",
    slug: "general-science",
    moduleNumber: 5,
    title: "General Science",
    description:
      "High-yield Physics, Chemistry, and Biology notes tailored for SSC, Railways, Defence, and Prelims — laws, units, diseases, nutrition, and genetics.",
    accentColor: "#0369a1",
    level: "Beginner",
    plannedChapterCount: 15,
    sortOrder: 50,
    status: "published",
  },
  {
    id: "mod-quant-aptitude",
    slug: "quantitative-aptitude",
    moduleNumber: 6,
    title: "Quantitative Aptitude",
    description:
      "Percentages, profit & loss, ratio, SI/CI, time & work, speed & distance, number system, algebra, geometry, trigonometry, and data interpretation.",
    accentColor: "#991b1b",
    level: "Intermediate",
    plannedChapterCount: 18,
    sortOrder: 60,
    status: "published",
  },
  {
    id: "mod-reasoning",
    slug: "reasoning-and-mental-ability",
    moduleNumber: 7,
    title: "Reasoning & Mental Ability",
    description:
      "Syllogisms, seating arrangement, puzzles, blood relations, coding-decoding, series, direction sense, analogies, and non-verbal reasoning.",
    accentColor: "#334155",
    level: "Beginner",
    plannedChapterCount: 14,
    sortOrder: 70,
    status: "published",
  },
  {
    id: "mod-english",
    slug: "english-language-comprehension",
    moduleNumber: 8,
    title: "English Language & Comprehension",
    description:
      "Grammar rules, error spotting, active/passive voice, narration, idioms, one-word substitutions, cloze tests, and reading comprehension.",
    accentColor: "#1e40af",
    level: "Beginner",
    plannedChapterCount: 12,
    sortOrder: 80,
    status: "published",
  },
  {
    id: "mod-static-gk",
    slug: "static-gk-and-current-affairs",
    moduleNumber: 9,
    title: "Static GK & Current Affairs",
    description:
      "Important days, awards, national parks, classical dances, international organizations, government schemes, sports, and exam-focused digests.",
    accentColor: "#b45309",
    level: "Beginner",
    plannedChapterCount: 10,
    sortOrder: 90,
    status: "published",
  },
  {
    id: "mod-environment",
    slug: "environment-and-ecology",
    moduleNumber: 10,
    title: "Environment & Ecology",
    description:
      "Ecosystems, biodiversity hotspots, IUCN categories, Ramsar wetlands, climate change treaties, COP summits, and Indian environmental laws.",
    accentColor: "#065f46",
    level: "Intermediate",
    plannedChapterCount: 10,
    sortOrder: 100,
    status: "published",
  },
  {
    id: "mod-computer",
    slug: "computer-awareness",
    moduleNumber: 11,
    title: "Computer Awareness",
    description:
      "Hardware, software, operating systems, DBMS, networking protocols, cybersecurity basics, MS Office shortcuts, and memory hierarchy.",
    accentColor: "#475569",
    level: "Beginner",
    plannedChapterCount: 8,
    sortOrder: 110,
    status: "published",
  },
  {
    id: "mod-ethics-essay",
    slug: "ethics-governance-and-essay",
    moduleNumber: 12,
    title: "Ethics, Governance & Essay",
    description:
      "Integrity, public service values, constitutional morality, RTI, Citizen's Charters, case study frameworks, and Mains essay structuring.",
    accentColor: "#7f1d1d",
    level: "Advanced",
    plannedChapterCount: 8,
    sortOrder: 120,
    status: "published",
  },
];

export const MODULE_1_PLANNED_SYLLABUS: Array<{
  chapterNumber: number;
  title: string;
  summary: string;
}> = [];

export const DEFAULT_LEARNING_CHAPTERS: Omit<
  LearningChapter,
  "createdAt" | "updatedAt"
>[] = [...POLITY_PDF_CHAPTERS, ...HISTORY_CHAPTERS];
