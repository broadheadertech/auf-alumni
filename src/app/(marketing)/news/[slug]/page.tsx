/**
 * Newsroom article page. Server-rendered from convex/articles.ts — only
 * published articles resolve; drafts and archived articles 404.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/lib/convex-api";
import { formatArticleDate, toParagraphs } from "@/lib/article-format";
import { PageHeader } from "@/components/auf/PublicShell";

type Params = Promise<{ slug: string }>;

type Article = {
  _id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string | null;
  publishedAt: number;
  coverUrl: string | null;
};

async function loadArticle(slug: string): Promise<Article | null> {
  try {
    return (await fetchQuery(api.articles.getPublishedBySlug, { slug })) as Article | null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) return { title: "Article not found | AUF Alumni Network" };
  return {
    title: `${article.title} | AUF Alumni Network`,
    description: article.excerpt ?? toParagraphs(article.body)[0]?.slice(0, 160),
  };
}

export default async function NewsArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) notFound();

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Newsroom", href: "/news" },
          { label: article.category ?? article.title },
        ]}
        title={article.title}
      />

      <div className="pub-wrap pub-body">
        <article className="pub-prose max-w-[760px]">
          <p className="pub-note">
            {article.category ? `${article.category} · ` : ""}
            {formatArticleDate(article.publishedAt)}
          </p>
          {article.excerpt && (
            <p className="font-serif !text-[29px] !leading-[1.4] max-sm:!text-[24px]">{article.excerpt}</p>
          )}
          {article.coverUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.coverUrl} alt="" className="my-8 aspect-[2/1] w-full object-cover" />
          )}
          {toParagraphs(article.body).map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </article>
      </div>
    </>
  );
}
