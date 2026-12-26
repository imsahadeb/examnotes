import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

export async function generateMetadata(): Promise<Metadata> {
  return buildCmsPageMetadata("privacy-policy");
}

export default function PrivacyPolicyPage() {
  return <DynamicCmsPage slug="privacy-policy" allowDefaultFallback />;
}
