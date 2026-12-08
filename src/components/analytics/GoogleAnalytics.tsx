"use client";

import React from "react";
import Script from "next/script";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Privacy-safe GA4 event tracker.
 * Never pass patient names, phone numbers, emails, or medical test results.
 */
export function trackConversionEvent(
  eventName:
    | "booking_submitted"
    | "home_collection_submitted"
    | "contact_form_submitted"
    | "whatsapp_click"
    | "phone_click",
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params || {});
}

export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-KXMB8TXV"
        strategy="afterInteractive"
      />
      <Script id="gtm-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${gaId ? `gtag('config', '${gaId}', { anonymize_ip: true });` : ""}
        `}
      </Script>
    </>
  );
}
