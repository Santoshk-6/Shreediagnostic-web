import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Diagnostic Tests & Pathology Services in Pune",
  description:
    "Browse 130+ blood tests and clinical pathology investigations in Pune including CBC, Thyroid Profile, HbA1c, Lipid Profile, LFT, KFT, Vitamin D, and Fever Panels.",
  path: "/services",
  keywords: [
    "blood test in pune",
    "pathology tests pune",
    "cbc test in pune",
    "thyroid test in pune",
    "hba1c test pune",
    "lipid profile test pune",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
