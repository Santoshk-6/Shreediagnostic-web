import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical Disclaimer",
  description: "Medical information and diagnostic report interpretation disclaimer for Shree Diagnostic Center.",
  path: "/disclaimer",
});

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
