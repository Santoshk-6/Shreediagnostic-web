import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us & 4 Pune Branch Addresses",
  description:
    "Contact Shree Diagnostic Center at +91 9028284747 or WhatsApp +91 7391914555. Visit our 4 branches in Khed Shivapur, Rajgad Hospital, Katraj, and Kondhwa (8:00 AM – 11:00 PM).",
  path: "/contact",
  keywords: [
    "shree diagnostic center contact",
    "pathology lab near me pune",
    "khed shivapur diagnostic center",
    "katraj pathology lab contact",
    "kondhwa diagnostic center",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
