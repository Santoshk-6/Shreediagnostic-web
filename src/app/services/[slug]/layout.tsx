import React from "react";
import type { Metadata } from "next";
import { PATHOLOGY_TESTS } from "@/data/tests";
import { buildPageMetadata, buildServiceSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const test = PATHOLOGY_TESTS.find((t) => t.slug === slug);
  if (!test) {
    return buildPageMetadata({
      title: "Diagnostic Test Not Found",
      description: "The requested diagnostic test was not found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${test.name} in Pune – Price ₹${test.price}, Preparation & Report Time`,
    description: `${test.shortDescription} Book ${test.name} in Pune at Shree Diagnostic Center (Khed Shivapur, Katraj, Kondhwa) or schedule morning home sample collection.`,
    path: `/services/${test.slug}`,
    keywords: [
      `${test.name} in pune`,
      `${test.name} price pune`,
      test.category,
      "blood test pune",
      "shree diagnostic center",
    ],
  });
}

export default async function SingleServiceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const test = PATHOLOGY_TESTS.find((t) => t.slug === slug);

  return (
    <>
      {test && (
        <>
          <JsonLd
            data={buildServiceSchema({
              name: test.name,
              description: test.description || test.shortDescription,
              path: `/services/${test.slug}`,
              price: test.price,
            })}
          />
          <JsonLd
            data={buildBreadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Services & Tests", url: "/services" },
              { name: test.name, url: `/services/${test.slug}` },
            ])}
          />
        </>
      )}
      {children}
    </>
  );
}
