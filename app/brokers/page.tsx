import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BrokersClient } from "@/components/BrokersClient";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCachedSettings } from "@/lib/public-cache";

export const metadata: Metadata = {
  title: "Top Stock Brokers in India — Brokerage Charges & Comparison",
  description:
    "Compare top SEBI-registered Indian stock brokers including Zerodha, Groww, Angel One, Upstox, Dhan, ICICI Direct, and HDFC Sky.",
  alternates: { canonical: "/brokers" },
};

const BROKER_FAQS = [
  {
    question: "What is the difference between a discount broker and a full-service broker?",
    answer:
      "Discount brokers charge low flat fees (₹0–₹20 per order) and offer DIY platforms without advisory. Full-service brokers bundle research reports, dedicated relationship managers, and 3-in-1 bank integration at higher brokerage plans.",
  },
  {
    question: "Are my shares safe if a stockbroker shuts down?",
    answer:
      "Yes. Your stocks are held in electronic form with government-regulated depositories (CDSL or NSDL), not on the broker's balance sheet. Always verify that a broker is SEBI-registered before depositing funds.",
  },
  {
    question: "What hidden charges exist besides brokerage?",
    answer:
      "Look at Demat AMC (Annual Maintenance Charge), DP charges when selling delivery shares, STT, GST (18% on brokerage), exchange transaction fees, stamp duty, and SEBI turnover charges.",
  },
];

async function BrokersContent() {
  await connection();
  const settings = await getCachedSettings();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f2937]">
      <SiteHeader siteName={settings.siteName} />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Brokers" }]}
          className="mb-3"
        />
        <div className="mb-6 border-b-2 border-[#be1f24] pb-3">
          <h1 className="font-serif italic text-[32px] font-bold leading-none text-[#171725] sm:text-[36px]">
            Top Stock Brokers in India
          </h1>
          <p className="mt-1.5 text-[13.5px] text-gray-600">
            Side-by-side fee comparison of leading SEBI-registered discount and full-service brokers.
          </p>
        </div>

        <BrokersClient />
        <FaqAccordion items={BROKER_FAQS} />
      </main>

      <SiteFooter siteName={settings.siteName} />
    </div>
  );
}

export default function BrokersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader />
          <main className="mx-auto w-full max-w-[1440px] flex-1 animate-pulse px-4 py-6 sm:px-6 lg:px-8">
            <div className="h-10 w-64 rounded bg-gray-200" />
            <div className="mt-6 h-[320px] rounded-[6px] bg-gray-100" />
          </main>
          <SiteFooter />
        </div>
      }
    >
      <BrokersContent />
    </Suspense>
  );
}
