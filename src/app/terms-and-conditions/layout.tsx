import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for diagnostic testing, home sample collection, and digital reports at Shree Diagnostic Center.",
  path: "/terms-and-conditions",
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
