import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { getCachedArticleBySlug } from "@/lib/public-cache";
import { getArticlePath } from "@/lib/routes";

interface LegacyArticlePageProps {
  params: Promise<{ slug: string }>;
}

async function RedirectInner({ params }: LegacyArticlePageProps) {
  const { slug } = await params;
  const article = await getCachedArticleBySlug(slug).catch(() => null);
  if (!article) {
    notFound();
  }
  permanentRedirect(getArticlePath(article.category, article.slug));
  return null;
}

export default function LegacyArticleRedirect(props: LegacyArticlePageProps) {
  return (
    <Suspense fallback={null}>
      <RedirectInner {...props} />
    </Suspense>
  );
}
