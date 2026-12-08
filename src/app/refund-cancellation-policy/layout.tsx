import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy",
  description: "Booking rescheduling, refund, and cancellation guidelines for Shree Diagnostic Center.",
  path: "/refund-cancellation-policy",
  noIndex: true,
});

export default function RefundPolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
