import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { PHYSICAL_BRANCHES } from "@/data/locations";
import { PATHOLOGY_TESTS } from "@/data/tests";
import { HEALTH_PACKAGES } from "@/data/packages";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/health-packages", changeFrequency: "weekly", priority: 0.9 },
    { path: "/home-sample-collection", changeFrequency: "weekly", priority: 0.9 },
    { path: "/locations", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/resources", changeFrequency: "weekly", priority: 0.8 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/offers", changeFrequency: "weekly", priority: 0.7 },
    { path: "/partners", changeFrequency: "monthly", priority: 0.6 },
    { path: "/partner-with-us", changeFrequency: "monthly", priority: 0.6 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.5 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
    { path: "/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/disclaimer", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const branchEntries: MetadataRoute.Sitemap = PHYSICAL_BRANCHES.map((branch) => ({
    url: `${SITE_URL}/locations/${branch.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const testEntries: MetadataRoute.Sitemap = PATHOLOGY_TESTS.map((test) => ({
    url: `${SITE_URL}/services/${test.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const packageEntries: MetadataRoute.Sitemap = HEALTH_PACKAGES.map((pkg) => ({
    url: `${SITE_URL}/health-packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_URL}/resources/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...branchEntries,
    ...testEntries,
    ...packageEntries,
    ...articleEntries,
  ];
}
