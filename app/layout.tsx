import type { Metadata } from "next";
import { Antonio, Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import { VisitorTracker } from "@/components/VisitorTracker";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://marketsdaily.live");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MarketsDaily — Financial News, Live Markets & Analysis",
    template: "%s | MarketsDaily",
  },
  description:
    "MarketsDaily (marketsdaily.live) delivers Indian & global financial news, live NSE/BSE quotes, and market analysis.",
  openGraph: {
    type: "website",
    siteName: "MarketsDaily",
    url: siteUrl,
    title: "MarketsDaily — Financial News, Live Markets & Analysis",
    description:
      "Daily Indian & global financial news, live market quotes, and macroeconomic analysis.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MarketsDaily — Indian & Global Financial News & Live Markets",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MarketsDaily — Financial News, Live Markets & Analysis",
    description:
      "Daily Indian & global financial news, live market quotes, and macroeconomic analysis.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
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
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsMediaOrganization",
              name: "MarketsDaily",
              url: siteUrl,
              logo: {
                "@type": "ImageObject",
                url: `${siteUrl}/logo-marketsdaily.png`,
                width: 1015,
                height: 180,
              },
            }),
          }}
        />
        <VisitorTracker />
        {children}
      </body>
    </html>
  );
}
