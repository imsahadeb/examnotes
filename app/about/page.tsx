import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

export async function generateMetadata(): Promise<Metadata> {
  return buildCmsPageMetadata("about");
}

export default function AboutPage() {
  return <DynamicCmsPage slug="about" allowDefaultFallback />;
}
