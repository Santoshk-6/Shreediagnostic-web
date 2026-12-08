import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Full Body Health Checkup Packages in Pune",
  description:
    "Compare affordable full body health checkup packages in Pune covering heart, diabetes, thyroid, liver, kidney, and vitamin screening with morning home sample collection.",
  path: "/health-packages",
  keywords: [
    "full body health checkup in pune",
    "preventive health checkup pune",
    "full body blood test package pune",
    "master health checkup pune",
  ],
});

export default function HealthPackagesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
