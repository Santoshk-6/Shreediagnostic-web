import React from "react";
import { buildPageMetadata, buildVerifiedDoctorsSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "About Us & Verified Pathologists",
  description:
    "Learn about Shree Diagnostic Center in Pune, our verified pathologists Dr. Hegawane Akshay Sudhir and Dr. Jitendra Suru, laboratory quality standards, and 4 physical branches.",
  path: "/about",
  keywords: [
    "about shree diagnostic center",
    "pathologists in pune",
    "Dr. Hegawane Akshay Sudhir",
    "Dr. Jitendra Suru",
    "pathology laboratory pune",
  ],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={buildVerifiedDoctorsSchema()} />
      {children}
    </>
  );
}
