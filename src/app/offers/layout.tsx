import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Health Awareness Posters & Diagnostic Campaigns",
  description:
    "Explore clinical diagnostic profiles, disease awareness screening posters, and preventive health campaigns at Shree Diagnostic Center.",
  path: "/offers",
});

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
