import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CalculatorFaqList } from "@/components/CalculatorFaqList";
import { CalculatorToolClient } from "@/components/CalculatorToolClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  CALCULATORS,
  type CalculatorGuide,
} from "@/lib/calculators";
import { getSiteUrl } from "@/lib/site-url";

export function CalculatorPageTemplate({ guide }: { guide: CalculatorGuide }) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/calculators/${guide.slug}`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools & Calculators",
        item: `${siteUrl}/calculators`,
      },
      { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
    ],
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `InvestingRadar ${guide.title}`,
    url: pageUrl,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: guide.metaDescription,
  };

  const relatedLinks = CALCULATORS.filter((c) => c.slug !== guide.slug).slice(0, 5);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#222222]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
        />

        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Tools & Calculators", href: "/calculators" },
            { label: guide.title },
          ]}
          className="mb-3"
        />

        <h1 className="mb-6 text-[32px] font-medium leading-tight tracking-[-0.02em] text-[#171725] sm:text-[36px]">
          {guide.title}
        </h1>

        <CalculatorToolClient slug={guide.slug} />

        {/* Long-form SEO Guide directly below (matching clean Zerodha reading flow) */}
        <article className="mt-12 max-w-[940px] space-y-8 text-[15px] leading-[1.78] text-[#4a4a4a]">
          <section>
            <h2 className="mb-3 text-[22px] font-medium tracking-[-0.01em] text-[#222222]">
              {guide.whatIsHeading}
            </h2>
            <div className="space-y-3.5">
              {guide.whatIsParagraphs.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-[20px] font-medium text-[#222222]">
              {guide.whyHeading}
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              {guide.benefits.map((b) => (
                <li key={b.slice(0, 40)}>{b}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-[20px] font-medium text-[#222222]">
              {guide.comparisonHeading}
            </h2>
            <p className="mb-3">{guide.comparisonIntro}</p>
            <ol className="list-decimal space-y-2.5 pl-5">
              {guide.comparisonPoints.map((pt) => (
                <li key={pt.slice(0, 40)}>{pt}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="mb-3 text-[20px] font-medium text-[#222222]">
              How to use this {guide.title}
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              {guide.howToSteps.map((step) => (
                <li key={step.slice(0, 40)}>{step}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-[22px] font-medium tracking-[-0.01em] text-[#222222]">
              {guide.formulaHeading}
            </h2>
            <p className="mb-4">{guide.formulaIntro}</p>

            <div className="my-5 rounded-[4px] border border-[#e6e6e6] bg-[#fafafa] px-5 py-5 text-center font-serif text-[19px] text-[#171725] sm:text-[21px]">
              {guide.formulaDisplay}
            </div>

            <p className="mb-2 font-medium text-[#222222]">Where:</p>
            <ul className="space-y-1.5 text-[14.5px]">
              {guide.formulaVars.map((v) => (
                <li key={v.symbol}>
                  <strong className="text-[#222222]">{v.symbol}</strong> = {v.meaning}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#ececec] pt-5">
              <h3 className="mb-2 text-[17px] font-medium text-[#222222]">
                {guide.exampleTitle}
              </h3>
              <p className="mb-3">{guide.exampleIntro}</p>
              <ul className="list-disc space-y-1.5 pl-5 text-[14.5px]">
                {guide.exampleSteps.map((s) => (
                  <li key={s.slice(0, 40)}>{s}</li>
                ))}
              </ul>
              <p className="mt-3 font-medium text-[#222222] tabular-nums">
                {guide.exampleResult}
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-[20px] font-medium text-[#222222]">
              {guide.realityHeading}
            </h2>
            <p>{guide.realityBody}</p>
          </section>

          <section>
            <h2 className="mb-3 text-[20px] font-medium text-[#222222]">
              {guide.taxHeading}
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              {guide.taxPoints.map((pt) => (
                <li key={pt.slice(0, 40)}>{pt}</li>
              ))}
            </ul>
          </section>
        </article>

        <div className="max-w-[940px]">
          <CalculatorFaqList items={guide.faqs} />

          <section className="mt-10">
            <h2 className="mb-3 text-[18px] font-medium text-[#222222]">
              More Calculators
            </h2>
            <ul className="space-y-2 text-[14px]">
              {relatedLinks.map((item) => (
                <li key={item.slug} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#be1f24]" />
                  <Link
                    href={`/calculators/${item.slug}`}
                    className="text-[#be1f24] hover:underline"
                  >
                    {item.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
