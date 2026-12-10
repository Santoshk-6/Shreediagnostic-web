import type { Metadata } from "next";
import { BranchLocation } from "@/data/locations";
import { Article } from "@/data/articles";

export const SITE_URL = "https://www.shreediagnosticcenter.in";
export const SITE_NAME = "Shree Diagnostic Center";
export const SITE_PHONE = "+919028284747";
export const SITE_PHONE_DISPLAY = "+91 9028284747";
export const SITE_WHATSAPP = "https://wa.me/917391914555";
export const SITE_EMAIL = "rajgadhospitalkk@gmail.com";
export const DEFAULT_OG_IMAGE = "/images/logo/logo.png";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 800,
          height: 800,
          alt: `${SITE_NAME} Logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo.png`,
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "At Post Khed Shivapur, Tal. Haveli, Sulochana Nivas, Ground Floor, Shop No. 1",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "412205",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_PHONE,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildMedicalLabBranchSchema(branch: BranchLocation) {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalLaboratory", "LocalBusiness"],
    "@id": `${SITE_URL}/locations/${branch.slug}#branch`,
    name: `${SITE_NAME} – ${branch.name}`,
    url: `${SITE_URL}/locations/${branch.slug}`,
    image: `${SITE_URL}/images/logo/logo.png`,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: branch.city,
      addressRegion: "Maharashtra",
      postalCode: branch.pincode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "23:00",
      },
    ],
    areaServed: branch.areaServed || branch.city,
    medicalSpecialty: "Pathology",
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  price,
}: {
  name: string;
  description: string;
  path: string;
  price: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: "Pune",
    },
    offers: {
      "@type": "Offer",
      price: String(price),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}${path}`,
    },
  };
}

export function buildVerifiedDoctorsSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Dr. Hegawane Akshay Sudhir",
      jobTitle: "Consultant Pathologist",
      identifier: "2020/09/5596",
      affiliation: {
        "@type": "MedicalOrganization",
        name: "CLINOVA LAB",
      },
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Dr. Jitendra Suru",
      jobTitle: "MD Pathology",
      identifier: "MMC Reg. No.: 2002/02/558",
      affiliation: {
        "@type": "MedicalOrganization",
        name: "ANAND RISHIJI LAB (PUNE)",
      },
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ];
}

export function buildArticleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    url: `${SITE_URL}/resources/${article.slug}`,
    datePublished: article.publishedIso || "2026-09-18",
    dateModified: article.updatedIso || article.publishedIso || "2026-12-08",
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/resources/${article.slug}`,
    },
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
