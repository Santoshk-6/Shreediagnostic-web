import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Partner With Us – B2B Lab & Corporate Health Camps",
  description:
    "Partner with Shree Diagnostic Center for B2B pathology processing, hospital lab tie-ups, clinic sample pickups, and corporate health checkup camps in Pune.",
  path: "/partner-with-us",
});

export default function PartnerWithUsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
