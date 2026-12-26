import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

export async function generateMetadata(): Promise<Metadata> {
  return buildCmsPageMetadata("contact");
}

export default function ContactPage() {
  return <DynamicCmsPage slug="contact" allowDefaultFallback />;
}
