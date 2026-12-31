import { Suspense } from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  Antonio,
  Caveat,
  Geist_Mono,
  Handlee,
  Hind_Siliguri,
  Inter,
  Kalam,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Patrick_Hand,
  Source_Serif_4,
} from "next/font/google";
import { AuthSessionProvider } from "@/components/AuthSessionProvider";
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

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin"],
  weight: ["400"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const handlee = Handlee({
  variable: "--font-handlee",
  subsets: ["latin"],
  weight: ["400"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-bn-sans",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-bn-serif",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ExamNotes — Government Exam Study Notes Reader",
    template: "%s | ExamNotes",
  },
  description:
    "Focused, subject-wise study notes and practice quizzes for Indian government exams including UPSC, SSC, Banking, Railways, and State PSC.",
  openGraph: {
    type: "website",
    siteName: "ExamNotes",
    url: siteUrl,
    title: "ExamNotes — Government Exam Study Notes Reader",
    description:
      "Focused, subject-wise study notes and practice quizzes for Indian government exams including UPSC, SSC, Banking, Railways, and State PSC.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ExamNotes — Government Exam Study Notes Reader",
    description:
      "Focused, subject-wise study notes and practice quizzes for Indian government exams including UPSC, SSC, Banking, Railways, and State PSC.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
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
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} ${antonio.variable} ${geistMono.variable} ${kalam.variable} ${patrickHand.variable} ${caveat.variable} ${handlee.variable} ${hindSiliguri.variable} ${notoSansBengali.variable} ${notoSerifBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1f2937] font-sans">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var e=localStorage.getItem("ir_learn_font_en_v1");var b=localStorage.getItem("ir_learn_font_bn_v1");if(e==="kalam"||e==="patrick"||e==="caveat"||e==="handlee"||e==="inter"||e==="serif")document.documentElement.dataset.fontEn=e;if(b==="hind"||b==="noto-sans"||b==="noto-serif")document.documentElement.dataset.fontBn=b;}catch(_){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                name: "ExamNotes",
                url: siteUrl,
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "ExamNotes",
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
        <AuthSessionProvider>
          <VisitorTracker />
          <Analytics />
          <SpeedInsights />
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
