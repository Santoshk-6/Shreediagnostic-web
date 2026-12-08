import React from "react";
import type { Metadata } from "next";
import { HEALTH_PACKAGES } from "@/data/packages";
import { buildPageMetadata, buildServiceSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = HEALTH_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    return buildPageMetadata({
      title: "Health Package Not Found",
      description: "The requested health checkup package was not found.",
      path: `/health-packages/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${pkg.name} in Pune (${pkg.testCount} Parameters) – ₹${pkg.price}`,
    description: `${pkg.description} Available at our 4 Pune branches and via morning home sample collection.`,
    path: `/health-packages/${pkg.slug}`,
    keywords: [
      `${pkg.name} pune`,
      "full body health checkup in pune",
      "preventive health package pune",
      pkg.category,
    ],
  });
}

export default async function SinglePackageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = HEALTH_PACKAGES.find((p) => p.slug === slug);

  return (
    <>
      {pkg && (
        <>
          <JsonLd
            data={buildServiceSchema({
              name: pkg.name,
              description: pkg.description,
              path: `/health-packages/${pkg.slug}`,
              price: pkg.price,
            })}
          />
          <JsonLd
            data={buildBreadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Health Packages", url: "/health-packages" },
              { name: pkg.name, url: `/health-packages/${pkg.slug}` },
            ])}
          />
        </>
      )}
      {children}
    </>
  );
}
