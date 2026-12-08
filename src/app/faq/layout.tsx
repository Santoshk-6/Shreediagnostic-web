import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions (FAQs) | Blood Tests & Home Collection",
  description:
    "Answers to common patient questions about blood test fasting, home sample collection slots (8:00 AM – 1:00 PM), clinic hours (8:00 AM – 11:00 PM), and digital reports.",
  path: "/faq",
  keywords: [
    "blood test faq pune",
    "fasting before blood test",
    "home sample collection faq",
    "shree diagnostic center faq",
  ],
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
