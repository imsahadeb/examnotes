import { Suspense } from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Antonio, Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import { SnowEffect } from "@/components/SnowEffect";
import { VisitorTracker } from "@/components/VisitorTracker";
import { getCachedSettings } from "@/lib/public-cache";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

async function SnowEffectLoader() {
  const settings = await getCachedSettings().catch(() => null);
  if (!settings?.snowEffectEnabled) return null;
  return (
    <SnowEffect
      enabled={true}
      intensity={settings.snowEffectIntensity ?? "light"}
      color={settings.snowEffectColor ?? "#ffffff"}
    />
  );
}

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "InvestingRadar — Investing, Stock Market & Personal Finance",
    template: "%s | InvestingRadar",
  },
  description:
    "Track live Indian & global stock markets, Nifty 50, Sensex, mutual funds, IPOs, and personal finance news with clear, data-backed analysis.",
  openGraph: {
    type: "website",
    siteName: "InvestingRadar",
    url: siteUrl,
    title: "InvestingRadar — Investing, Stock Market & Personal Finance",
    description:
      "Track live Indian & global stock markets, Nifty 50, Sensex, mutual funds, IPOs, and personal finance news with clear, data-backed analysis.",
    images: [
      {
        url: "/og-share.jpg",
        secureUrl: `${siteUrl}/og-share.jpg`,
        width: 1200,
        height: 630,
        alt: "InvestingRadar — Investing, Stock Market & Personal Finance",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InvestingRadar — Investing, Stock Market & Personal Finance",
    description:
      "Track live Indian & global stock markets, Nifty 50, Sensex, mutual funds, IPOs, and personal finance news with clear, data-backed analysis.",
    images: ["/og-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} ${antonio.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1f2937] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "NewsMediaOrganization",
                name: "InvestingRadar",
                url: siteUrl,
                logo: {
                  "@type": "ImageObject",
                  url: `${siteUrl}/logo-investingradar.png`,
                  width: 1224,
                  height: 192,
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "InvestingRadar",
                alternateName: "investingradar.in",
                url: siteUrl,
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: `${siteUrl}/?q={search_term_string}`,
                  },
                  "query-input": "required name=search_term_string",
                },
              },
            ]),
          }}
        />
        <Suspense fallback={null}>
          <SnowEffectLoader />
        </Suspense>
        <VisitorTracker />
        <Analytics />
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
