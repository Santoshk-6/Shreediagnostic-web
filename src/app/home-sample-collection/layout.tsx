import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Home Blood Sample Collection in Pune | Check Pincode Coverage",
  description:
    "Book morning home blood sample collection in Pune (8:00 AM – 1:00 PM in 30-minute slots). Check pincode coverage for Khed Shivapur (412205), Katraj (411046), and Kondhwa (411048).",
  path: "/home-sample-collection",
  keywords: [
    "home blood sample collection in pune",
    "blood test at home in pune",
    "home collection pincode coverage pune",
    "shree diagnostic home collection",
  ],
});

export default function HomeCollectionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
