import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Laboratory Photo Gallery & Infrastructure",
  description:
    "View Shree Diagnostic Center's automated laboratory analyzers, sterile sample collection bays, and diagnostic facilities in Pune.",
  path: "/gallery",
});

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
