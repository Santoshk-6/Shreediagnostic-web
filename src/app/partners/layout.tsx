import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Clinical Diagnostic Partners & Alliances",
  description:
    "Explore Shree Diagnostic Center's specialized clinical diagnostic partners including Clinova Diagnostics and NIPTR Genetics for advanced molecular and prenatal testing.",
  path: "/partners",
});

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
