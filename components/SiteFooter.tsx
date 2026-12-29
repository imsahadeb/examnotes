import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getFooterSitePages } from "@/lib/db";
import { DEFAULT_SITE_PAGES, getPublicPagePath } from "@/lib/default-pages";
import { getCategoryPath } from "@/lib/routes";
import { BrandLogo } from "./BrandLogo";

function DefaultCompanyLinks() {
  return (
    <ul className="space-y-1.5 text-[12.5px] text-white/65">
      <li>
        <Link href="/authors" className="transition hover:text-white">
          › Editorial Team
        </Link>
      </li>
      {DEFAULT_SITE_PAGES.map((p) => (
        <li key={p.slug}>
          <Link
            href={getPublicPagePath(p.slug)}
            className="transition hover:text-white"
          >
            › {p.title}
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
    <ul className="space-y-1.5 text-[12.5px] text-white/65">
      <li>
        <Link href="/authors" className="transition hover:text-white">
          › Editorial Team
        </Link>
      </li>
      {pages.map((p) => (
        <li key={p.slug}>
          <Link
            href={getPublicPagePath(p.slug)}
            className="transition hover:text-white"
          >
            › {p.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter({ siteName = "InvestingRadar" }: { siteName?: string }) {
  return (
    <footer className="mt-auto bg-[#171725] text-white/80">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Row: Brand + Editorial Note */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-7 md:flex-row md:items-center">
          <div>
            <BrandLogo siteName={siteName} size="md" variant="dark" />
            <p data-nosnippet className="mt-2.5 max-w-md text-[12.5px] leading-relaxed text-white/65">
              Independent financial news, live market quotes, and macroeconomic coverage
              across Indian &amp; global equities, commodities, currencies, and digital assets.
            </p>
          </div>
          <p data-nosnippet className="max-w-sm border-l-2 border-[#be1f24] pl-3.5 text-[12px] leading-relaxed text-white/60">
            Information published on {siteName} is for informational and educational purposes
            only and does not constitute personalized financial, investment, tax, or legal advice.
          </p>
        </div>

        {/* 5-Column Directory */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Markets &amp; Data
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-white/65">
              <li>
                <Link href="/markets" className="transition hover:text-white">
                  › Market Overview
                </Link>
              </li>
              <li>
                <Link href="/markets/NIFTY" className="transition hover:text-white">
                  › Nifty 50 Live
                </Link>
              </li>
              <li>
                <Link href="/markets/SENSEX" className="transition hover:text-white">
                  › Sensex Live
                </Link>
              </li>
              <li>
                <Link href="/markets/SPX" className="transition hover:text-white">
                  › S&amp;P 500 Live
                </Link>
              </li>
              <li>
                <Link href="/markets/XAU-USD" className="transition hover:text-white">
                  › Gold Spot
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Calculators
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-white/65">
              <li>
                <Link href="/calculators" className="transition hover:text-white">
                  › All Calculators
                </Link>
              </li>
              <li>
                <Link href="/calculators/nps" className="transition hover:text-white">
                  › NPS Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/epf" className="transition hover:text-white">
                  › EPF Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/eps" className="transition hover:text-white">
                  › EPS-95 Pension
                </Link>
              </li>
              <li>
                <Link href="/calculators/ppf" className="transition hover:text-white">
                  › PPF Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/sip" className="transition hover:text-white">
                  › SIP Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/swp" className="transition hover:text-white">
                  › SWP Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/fd" className="transition hover:text-white">
                  › FD Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/emi" className="transition hover:text-white">
                  › EMI Calculator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              News &amp; Sections
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-white/65">
              {["Markets", "Stocks", "Commodities", "Currencies", "Crypto", "Economy", "Analysis"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      href={getCategoryPath(cat)}
                      className="transition hover:text-white"
                    >
                      › {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Newsroom
            </h3>
            <ul className="space-y-1.5 text-[12.5px] text-white/65">
              <li>
                <Link href="/authors" className="transition hover:text-white">
                  › Meet Our Reporters
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="transition hover:text-white">
                  › Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="transition hover:text-white">
                  › Risk Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition hover:text-white">
                  › Sitemap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[13px] font-bold text-white">
              Company
            </h3>
            <Suspense fallback={<DefaultCompanyLinks />}>
              <DynamicCompanyLinks />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-black py-3 text-center text-[11px] text-white/55">
        © 2026 {siteName}. All rights reserved.
      </div>
    </footer>
  );
}
