import type { Metadata } from "next";
import { Antonio, Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import { VisitorTracker } from "@/components/VisitorTracker";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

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
    default: "ShareMarkets — Live Share Market News, NSE/BSE & Analysis",
    template: "%s | ShareMarkets",
  },
  description:
    "ShareMarkets (sharemarkets.live) delivers live share market news, NSE/BSE quotes, Nifty 50 & Sensex updates, IPOs, and financial analysis.",
  openGraph: {
    type: "website",
    siteName: "ShareMarkets",
    url: siteUrl,
    title: "ShareMarkets — Live Share Market News, NSE/BSE & Analysis",
    description:
      "Live share market news, NSE/BSE quotes, Nifty 50 & Sensex updates, IPO watch, and market analysis.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ShareMarkets — Live Share Market News, NSE/BSE & Analysis",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShareMarkets — Live Share Market News, NSE/BSE & Analysis",
    description:
      "Live share market news, NSE/BSE quotes, Nifty 50 & Sensex updates, IPO watch, and market analysis.",
    images: ["/og-image.png"],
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
                name: "ShareMarkets",
                url: siteUrl,
                logo: {
                  "@type": "ImageObject",
                  url: `${siteUrl}/logo-sharemarkets.png`,
                  width: 1058,
                  height: 180,
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "ShareMarkets",
                alternateName: "sharemarkets.live",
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
        <VisitorTracker />
        {children}
      </body>
    </html>
  );
}
