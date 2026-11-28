import type { Metadata } from "next";
import { getArticle, getArticles } from "@/lib/repository";
import ArticleView from "./_view";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title.en, description: a.excerpt.en } : {};
}

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ArticleView slug={(await params).slug} />;
}
