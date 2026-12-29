import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CalculatorsHubClient } from "@/components/CalculatorsHubClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Financial Calculators — NPS, EPF, EPS-95, SIP, SWP, FD & EMI",
  description:
    "Free Indian financial calculators with formulas, worked examples, and FAQs. Calculate NPS corpus, EPF maturity, EPS-95 pension, SIP, Step up SIP, Lumpsum, SWP, FD, and EMI.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsHubPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "InvestingRadar Financial Calculators",
    url: `${siteUrl}/calculators`,
    description:
      "Free Indian retirement, mutual fund, fixed deposit, and loan calculators with official formulas and guides.",
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#222222]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Tools & Calculators" },
          ]}
          className="mb-3"
        />

        <div className="mb-10">
          <h1 className="text-[36px] font-medium leading-tight tracking-[-0.02em] text-[#333333] sm:text-[40px]">
            Calculators
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-[#666666]">
            Simplify your financial decisions with practical retirement, mutual fund, fixed income, and loan calculators.
          </p>
        </div>

        <CalculatorsHubClient />
      </main>

      <SiteFooter />
    </div>
  );
}
