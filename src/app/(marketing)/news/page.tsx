import type { Metadata } from "next";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/lib/convex-api";
import { formatArticleDate } from "@/lib/article-format";
import { PageHeader } from "@/components/auf/PublicShell";
import { NewsCard } from "@/components/auf/NewsCard";

export const metadata: Metadata = {
  title: "Newsroom | AUF Alumni Network",
  description:
    "Updates from the AUF Alumni Network: verified-member milestones, employer partner launches, and upcoming alumni events.",
};

type ArticleCard = {
  _id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  publishedAt: number;
  coverUrl: string | null;
};

async function loadArticles(): Promise<ArticleCard[]> {
  try {
    return (await fetchQuery(api.articles.listPublished, {})) as ArticleCard[];
  } catch {
    return [];
  }
}

export default async function NewsPage() {
  const articles = await loadArticles();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Newsroom" }]}
        eyebrow="Newsroom"
        title={<>What&apos;s happening at AUF Alumni.</>}
        lead={
          <>
            Milestones, employer partner launches, and the events worth blocking
            on your calendar, from the Office of Alumni Relations.
          </>
        }
      />

      <div className="pub-wrap pub-body">
        {articles.length === 0 ? (
          <div className="pub-empty pub-ledger">
            <p>No news yet.</p>
            <p>Check back soon for updates from the AUF alumni community.</p>
          </div>
        ) : (
          <section aria-label="Newsroom" className="pub-news">
            {articles.map((a, i) => (
              <NewsCard
                key={a._id}
                href={`/news/${a.slug}`}
                title={a.title}
                excerpt={a.excerpt}
                category={a.category}
                date={formatArticleDate(a.publishedAt)}
                coverUrl={a.coverUrl}
                index={i}
                as="h2"
              />
            ))}
          </section>
        )}
      </div>
    </>
  );
}
