import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

export async function generateMetadata(): Promise<Metadata> {
  return buildCmsPageMetadata("disclaimer");
}

export default function DisclaimerPage() {
  return <DynamicCmsPage slug="disclaimer" allowDefaultFallback />;
}
