import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "Information on cookies and privacy-safe analytics used on Shree Diagnostic Center.",
  path: "/cookie-policy",
});

export default function CookiePolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
