import type { SitePage } from "./types";

export const RESERVED_PAGE_SLUGS = new Set([
  "about",
  "editorial-policy",
  "disclaimer",
  "privacy-policy",
  "terms",
  "contact",
]);

export function getPublicPagePath(slug: string): string {
  return RESERVED_PAGE_SLUGS.has(slug) ? `/${slug}` : `/pages/${slug}`;
}

export interface DefaultPageSeed {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
  status: SitePage["status"];
  showInFooter: boolean;
  isSystem: boolean;
  sortOrder: number;
}

export const DEFAULT_SITE_PAGES: DefaultPageSeed[] = [
  {
    id: "page_about",
    slug: "about",
    title: "About ExamNotes",
    subtitle:
      "A focused, distraction-free study notes reader built for Indian government exam aspirants.",
    seoTitle: "About ExamNotes",
    seoDescription:
      "Learn about ExamNotes — structured, subject-wise study notes and practice quizzes for UPSC, SSC, Banking, Railways, and State PSC exams.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 1,
    contentHtml: `<h2>Our Mission</h2>
<p>ExamNotes provides clean, well-structured, textbook-style study notes for aspirants preparing for competitive government examinations including UPSC, SSC, Banking, Railways, Defence, and State PSC exams.</p>
<h2>How Our Notes Are Organized</h2>
<ul>
  <li><strong>Subject-wise modules:</strong> Every core exam subject is grouped into clear, numbered chapters.</li>
  <li><strong>Distraction-free reader:</strong> Read in standard web mode or full-screen book mode with progress tracking.</li>
  <li><strong>Quick-check quizzes:</strong> Reinforce key facts immediately at the end of chapters.</li>
  <li><strong>Structured revision summaries:</strong> High-yield takeaways designed for fast pre-exam revision.</li>
</ul>`,
  },
  {
    id: "page_editorial_policy",
    slug: "editorial-policy",
    title: "Content Policy",
    subtitle:
      "Standards governing accuracy, syllabus alignment, and corrections across our study notes.",
    seoTitle: "Content Policy",
    seoDescription:
      "Read our standards for accuracy, primary-source verification, and syllabus alignment for government exam study notes.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 2,
    contentHtml: `<h2>1. Source Verification</h2>
<p>Notes are cross-checked against standard public textbooks, constitutional texts, government portals, and official exam syllabi.</p>
<h2>2. Corrections &amp; Updates</h2>
<p>If you spot a factual discrepancy, outdated figure, or typo in any chapter, please reach out via our Contact page so we can review and update it promptly.</p>`,
  },
  {
    id: "page_disclaimer",
    slug: "disclaimer",
    title: "Disclaimer",
    subtitle:
      "Please read carefully before relying on study notes for exam preparation.",
    seoTitle: "Disclaimer",
    seoDescription:
      "Educational disclaimer stating that ExamNotes is an independent study resource not affiliated with any government exam board.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 3,
    contentHtml: `<h2>Educational Reference Only</h2>
<p>All notes, summaries, and practice quizzes on ExamNotes are provided solely for educational and exam-preparation purposes. ExamNotes is an independent platform and is not affiliated with UPSC, SSC, IBPS, RRB, or any government commission.</p>
<h2>Official Notifications</h2>
<p>Always verify exam dates, eligibility criteria, syllabus changes, and statutory amendments directly from official government notifications and gazettes.</p>`,
  },
  {
    id: "page_privacy_policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "Transparency on local reading progress, analytics, and cookies.",
    seoTitle: "Privacy Policy",
    seoDescription:
      "Understand how ExamNotes handles reading progress storage, analytics, cookies, and external links.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 4,
    contentHtml: `<h2>Local Reading Progress</h2>
<p>Chapter completion status and book-reader preferences (theme and font size) are stored locally in your browser via localStorage so your study progress stays on your device.</p>
<h2>Analytics &amp; Cookies</h2>
<p>We may collect aggregated, privacy-respecting usage metrics to understand which subjects and chapters are most helpful to students.</p>`,
  },
  {
    id: "page_terms",
    slug: "terms",
    title: "Terms of Service",
    subtitle: "Conditions for using ExamNotes study materials.",
    seoTitle: "Terms of Service",
    seoDescription:
      "Review the terms of service governing access to ExamNotes study notes and practice quizzes.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 5,
    contentHtml: `<h2>Use of Materials</h2>
<p>Study notes are provided for personal, non-commercial exam preparation. Bulk scraping or unauthorized republication without permission is prohibited.</p>
<h2>Availability</h2>
<p>This service is provided on an "as is" basis as we continually expand subjects and chapters.</p>`,
  },
  {
    id: "page_contact",
    slug: "contact",
    title: "Contact",
    subtitle:
      "Report corrections, suggest exam topics, or reach out with questions.",
    seoTitle: "Contact",
    seoDescription:
      "Contact ExamNotes to suggest new government exam subjects, report factual corrections, or ask questions.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 6,
    contentHtml: `<h2>Corrections &amp; Topic Suggestions</h2>
<p>Please include the subject and chapter title when reporting a correction or requesting a new exam topic.</p>`,
  },
];

export function getDefaultPageBySlug(slug: string): DefaultPageSeed | undefined {
  return DEFAULT_SITE_PAGES.find((p) => p.slug === slug);
}
