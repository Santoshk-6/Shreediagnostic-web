import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Health Articles, Test Preparation & Diagnostic Guides",
  description:
    "Medically reviewed guides on CBC tests, Thyroid (T3, T4, TSH), HbA1c, Lipid Profile, fasting requirements, and preparing for home blood sample collection.",
  path: "/resources",
  keywords: [
    "blood test preparation guide",
    "cbc test explained",
    "thyroid t3 t4 tsh guide",
    "fasting blood test guidelines",
  ],
});

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
