import type { Metadata } from "next";
import { CalculatorPageTemplate } from "@/components/CalculatorPageTemplate";
import { CALCULATOR_BY_SLUG } from "@/lib/calculators";

const guide = CALCULATOR_BY_SLUG.lumpsum;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.metaDescription,
  alternates: { canonical: `/calculators/${guide.slug}` },
};

export default function LumpsumCalculatorPage() {
  return <CalculatorPageTemplate guide={guide} />;
}
