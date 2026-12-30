import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getFooterSitePages } from "@/lib/db";
import { DEFAULT_SITE_PAGES, getPublicPagePath } from "@/lib/default-pages";
import { BrandLogo } from "./BrandLogo";

function DefaultCompanyLinks() {
  return (
    <ul className="space-y-1.5 text-[12.5px] text-[#4b5563]">
      {DEFAULT_SITE_PAGES.map((p) => (
        <li key={p.slug}>
          <Link
            href={getPublicPagePath(p.slug)}
            className="transition hover:text-[#b91c1c]"
          >
            {p.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function DynamicCompanyLinks() {
  await connection();
  const pages = await getFooterSitePages().catch(() => []);
  if (pages.length === 0) return <DefaultCompanyLinks />;
  return (
    <ul className="space-y-1.5 text-[12.5px] text-[#4b5563]">
      {pages.map((p) => (
        <li key={p.slug}>
          <Link
            href={getPublicPagePath(p.slug)}
            className="transition hover:text-[#b91c1c]"
          >
            {p.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter({ siteName = "ExamNotes" }: { siteName?: string }) {
  const displayName =
    !siteName ||
    /investing\s*radar|markets\s*daily|market\s*desk|share\s*markets/i.test(
      siteName
    )
      ? "ExamNotes"
      : siteName;

  return (
    <footer className="mt-auto border-t border-[#e5e7eb] bg-[#f8f9fa] text-[#374151]">
      <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#e5e7eb] pb-7 md:flex-row md:items-center">
          <div>
            <BrandLogo siteName={displayName} size="md" variant="light" />
            <p className="mt-2.5 max-w-md text-[12.5px] leading-relaxed text-[#6b7280]">
              Structured, distraction-free study notes and quick-check quizzes for
              UPSC, SSC, Banking, Railways, Defence, and State PSC exams.
            </p>
          </div>
          <p className="max-w-sm border-l-2 border-[#b91c1c] pl-3.5 text-[12px] leading-relaxed text-[#6b7280]">
            Notes are prepared for educational and exam-preparation reference.
            Always cross-check latest exam notifications and syllabus updates
            from official recruiting boards.
          </p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.05em] text-[#111827]">
              Core Subjects
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-[#4b5563]">
              <li>
                <Link href="/" className="transition hover:text-[#b91c1c]">
                  All Subjects
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/indian-polity-and-constitution"
                  className="transition hover:text-[#b91c1c]"
                >
                  Indian Polity &amp; Constitution
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/modern-indian-history"
                  className="transition hover:text-[#b91c1c]"
                >
                  Modern Indian History
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/indian-and-world-geography"
                  className="transition hover:text-[#b91c1c]"
                >
                  Geography
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/indian-economy"
                  className="transition hover:text-[#b91c1c]"
                >
                  Indian Economy
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/general-science"
                  className="transition hover:text-[#b91c1c]"
                >
                  General Science
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.05em] text-[#111827]">
              Exam Preparation
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-[#4b5563]">
              <li>
                <Link
                  href="/learn/quantitative-aptitude"
                  className="transition hover:text-[#b91c1c]"
                >
                  Quantitative Aptitude
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/reasoning-and-mental-ability"
                  className="transition hover:text-[#b91c1c]"
                >
                  Reasoning &amp; Mental Ability
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/english-language-comprehension"
                  className="transition hover:text-[#b91c1c]"
                >
                  English Language
                </Link>
              </li>
              <li>
                <Link
                  href="/learn/static-gk-and-current-affairs"
                  className="transition hover:text-[#b91c1c]"
                >
                  Static GK &amp; Current Affairs
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition hover:text-[#b91c1c]">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.05em] text-[#111827]">
              Information
            </h3>
            <Suspense fallback={<DefaultCompanyLinks />}>
              <DynamicCompanyLinks />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e5e7eb] bg-white py-3 text-center text-[11px] text-[#6b7280]">
        © 2026 {displayName}. All rights reserved.
      </div>
    </footer>
  );
}
