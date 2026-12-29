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
    title: "About InvestingRadar",
    subtitle:
      "An independent financial briefing desk focused on clarity, transparency, and verifiable public data.",
    seoTitle: "About InvestingRadar",
    seoDescription:
      "Learn how InvestingRadar covers Indian and global stock markets, RBI & SEBI filings, IPOs, and economy news with transparent, multi-source reporting.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 1,
    contentHtml: `<h2>Our Mission</h2>
<p>InvestingRadar helps retail investors and market observers cut through repetitive headline noise. Our editorial desk tracks verifiable facts from primary public filings (such as RBI releases, SEBI orders, and SEC Form 8-K reports), macroeconomic feeds, and trusted business news sources to publish structured, original briefings.</p>
<h2>What Makes Our Briefings Different</h2>
<ul>
  <li><strong>Multi-source reporting:</strong> Related developments are cross-referenced across independent feeds before publication.</li>
  <li><strong>Original visuals:</strong> Every cover graphic is produced exclusively for InvestingRadar — zero scraped news photography.</li>
  <li><strong>Source transparency:</strong> Public filings and reference feeds are cited cleanly at the end of every article.</li>
  <li><strong>Editorial review:</strong> Content is checked for accuracy, depth, and clarity before going live.</li>
</ul>`,
  },
  {
    id: "page_editorial_policy",
    slug: "editorial-policy",
    title: "Editorial Policy",
    subtitle:
      "Strict standards governing multi-source reporting, copyright respect, and editorial accuracy.",
    seoTitle: "Editorial Policy",
    seoDescription:
      "Read InvestingRadar's editorial standards for independent financial reporting, primary source verification, fair attribution, and prompt corrections.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 2,
    contentHtml: `<h2>1. Independent Reporting &amp; Attribution</h2>
<p>InvestingRadar does not scrape or republish full copyrighted articles from competing publishers. Our newsroom monitors permitted public RSS feeds, official press releases, licensed market data APIs, and regulatory filings (such as RBI, SEBI, and SEC EDGAR).</p>
<h2>2. Accuracy &amp; Quality Standards</h2>
<p>Every published briefing is structured to meet strict editorial benchmarks:</p>
<ul>
  <li>Clear, substantive context with structured analytical sections.</li>
  <li>Independent wording and synthesis verified against source facts.</li>
  <li>Balanced, neutral journalistic tone without hype or guaranteed-return claims.</li>
  <li>Clear citation of primary filings and official reference feeds.</li>
</ul>
<h2>3. Corrections &amp; Takedowns</h2>
<p>If you spot a factual discrepancy or are a publisher with a question about a referenced feed, please reach out via our Contact page. Corrections and source adjustments are handled promptly.</p>`,
  },
  {
    id: "page_disclaimer",
    slug: "disclaimer",
    title: "Financial & Risk Disclaimer",
    subtitle:
      "Please read carefully before relying on any market data or editorial briefing.",
    seoTitle: "Financial & Risk Disclaimer",
    seoDescription:
      "Important financial and investment risk disclaimer explaining that InvestingRadar content, charts, and market data are for educational purposes only.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 3,
    contentHtml: `<h2>Not Financial Advice</h2>
<p>All content, charts, market quotes, and briefings on InvestingRadar are provided solely for informational and educational purposes. Nothing published on this website constitutes personalized financial, investment, tax, accounting, or legal advice, nor a solicitation to buy, sell, or hold any security, commodity, currency, or digital asset.</p>
<h2>Market Data &amp; Accuracy</h2>
<p>Benchmark prices and quotes may be delayed, reference-only, or supplied by third-party public APIs. Investing involves substantial risk of loss, including loss of principal. Always verify material figures against official exchange releases and regulatory filings, and consult a qualified, licensed financial advisor.</p>`,
  },
  {
    id: "page_privacy_policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "Transparency on analytics, cookies, and third-party advertising services.",
    seoTitle: "Privacy Policy",
    seoDescription:
      "Understand how InvestingRadar handles analytics, cookies, server logs, external links, and advertising disclosures across our financial news platform.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 4,
    contentHtml: `<h2>Information We Collect</h2>
<p>InvestingRadar does not require visitors to create an account or submit personal financial credentials to read public briefings. Standard server logs (such as IP address, browser type, and requested URLs) may be processed temporarily for security, reliability, and abuse prevention.</p>
<h2>Cookies &amp; Advertising</h2>
<p>If advertising services such as Google AdSense are enabled on this site, third-party vendors may use cookies to serve ads based on a visitor's prior visits to this or other websites. Visitors can manage personalized advertising preferences through Google Ads Settings or their browser cookie controls.</p>
<h2>External Links</h2>
<p>Our briefings link to public reference sources such as regulatory filings and news organizations. We are not responsible for the privacy practices or content of external websites.</p>`,
  },
  {
    id: "page_terms",
    slug: "terms",
    title: "Terms of Service",
    subtitle: "Rules and conditions for accessing InvestingRadar.",
    seoTitle: "Terms of Service",
    seoDescription:
      "Review the terms of service governing your access to InvestingRadar news briefings, live market dashboards, stock charts, and educational modules.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 5,
    contentHtml: `<h2>Use of Content</h2>
<p>You may read, share links to, and quote brief excerpts from InvestingRadar briefings with proper attribution. Automated mass scraping or republication of our full editorial library without written permission is prohibited.</p>
<h2>Limitation of Liability</h2>
<p>InvestingRadar is provided on an "as is" and "as available" basis without warranties of uninterrupted availability or completeness. Under no circumstances shall InvestingRadar be liable for trading or investment decisions made in reliance on site content.</p>`,
  },
  {
    id: "page_contact",
    slug: "contact",
    title: "Contact Editorial Desk",
    subtitle:
      "Corrections, source attribution inquiries, and partnership questions.",
    seoTitle: "Contact Editorial Desk",
    seoDescription:
      "Contact the InvestingRadar editorial desk for factual corrections, source attribution inquiries, publisher rights questions, and newsroom partnerships.",
    status: "published",
    showInFooter: true,
    isSystem: true,
    sortOrder: 6,
    contentHtml: `<h2>Editorial &amp; Corrections</h2>
<p>Please include the briefing URL and supporting primary source documentation when reporting a factual correction or requesting a review.</p>
<blockquote>
  <p><strong>Editorial Desk:</strong> editorial@investingradar.in</p>
  <p><strong>Publisher / Rights Inquiries:</strong> compliance@investingradar.in</p>
</blockquote>
<p>Update these contact addresses from Admin &rarr; Pages whenever needed.</p>`,
  },
];

export function getDefaultPageBySlug(slug: string): DefaultPageSeed | undefined {
  return DEFAULT_SITE_PAGES.find((p) => p.slug === slug);
}
