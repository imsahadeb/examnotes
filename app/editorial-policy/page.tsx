import type { Metadata } from "next";
import { DynamicCmsPage, buildCmsPageMetadata } from "@/components/DynamicCmsPage";

export async function generateMetadata(): Promise<Metadata> {
  return buildCmsPageMetadata("editorial-policy");
}

export default function EditorialPolicyPage() {
  return <DynamicCmsPage slug="editorial-policy" allowDefaultFallback />;
}
