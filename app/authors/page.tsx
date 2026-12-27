import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { MapPin } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAuthors, getPublishedArticles, getSettings } from "@/lib/db";

export const metadata: Metadata = {
  title: "Editorial Team & Reporters | InvestingRadar",
  description:
    "Meet the InvestingRadar journalists, economists, and market analysts covering Indian and global finance.",
};

async function AuthorsDirectoryInner() {
  await connection();
  const [authors, published, settings] = await Promise.all([
    getAuthors(),
    getPublishedArticles(),
    getSettings(),
  ]);

  const counts = new Map<string, number>();
  for (const art of published) {
    const slugKey = art.authorSlug?.toLowerCase().trim();
    const nameKey = art.authorLabel?.toLowerCase().trim();
    if (slugKey) counts.set(slugKey, (counts.get(slugKey) ?? 0) + 1);
    else if (nameKey) counts.set(nameKey, (counts.get(nameKey) ?? 0) + 1);
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader siteName={settings.siteName} />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-2 text-[12px] text-gray-500">
          <Link href="/" className="font-semibold text-[#b91c1c] hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#1e3a8a]">Editorial Team</span>
        </div>

        <div className="border-b-2 border-[#b91c1c] pb-5">
          <h1 className="font-serif text-[34px] font-medium tracking-tight text-gray-900 sm:text-[42px]">
            Editorial Team
          </h1>
          <p className="mt-2 max-w-2xl text-[16px] text-gray-600">
            Meet our reporters and market analysts covering equities, central bank policy,
            commodities, currencies, and global macroeconomics.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => {
            const total =
              (counts.get(author.slug.toLowerCase()) ?? 0) +
              (counts.get(author.name.toLowerCase()) ?? 0);
            return (
              <Link
                key={author.slug}
                href={`/authors/${author.slug}`}
                className="group flex flex-col border border-gray-200 bg-white p-6 transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[16px] font-bold text-white"
                    style={{ backgroundColor: author.avatarColor }}
                  >
                    {author.avatarInitials}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-serif text-[20px] font-semibold text-gray-900 transition group-hover:text-[#b91c1c]">
                      {author.name}
                    </h2>
                    <p className="text-[12.5px] font-semibold text-[#b91c1c]">
                      {author.role}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-gray-500">
                      <MapPin className="h-3 w-3" />
                      {author.location}
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-gray-600 line-clamp-3">
                  {author.bio}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {author.categories.slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-[#bfdbfe] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1e3a8a]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11.5px] font-semibold text-gray-500 tabular-nums">
                    {total} article{total === 1 ? "" : "s"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function AuthorsDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="h-24 w-full border-b border-gray-200 bg-white" />
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-10 w-1/3 animate-pulse bg-gray-100" />
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="h-48 animate-pulse bg-gray-100" />
              <div className="h-48 animate-pulse bg-gray-100" />
              <div className="h-48 animate-pulse bg-gray-100" />
            </div>
          </div>
        </div>
      }
    >
      <AuthorsDirectoryInner />
    </Suspense>
  );
}
