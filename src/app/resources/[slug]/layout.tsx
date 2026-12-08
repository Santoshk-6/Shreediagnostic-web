import React from "react";
import type { Metadata } from "next";
import { ARTICLES } from "@/data/articles";
import { buildPageMetadata, buildArticleSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested health guide was not found.",
      path: `/resources/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/resources/${article.slug}`,
    type: "article",
    keywords: [article.category, "blood test guide", "shree diagnostic center pune"],
  });
}

export default async function SingleArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  return (
    <>
      {article && (
        <>
          <JsonLd data={buildArticleSchema(article)} />
          <JsonLd
            data={buildBreadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Resources", url: "/resources" },
              { name: article.title, url: `/resources/${article.slug}` },
            ])}
          />
        </>
      )}
      {children}
    </>
  );
}
