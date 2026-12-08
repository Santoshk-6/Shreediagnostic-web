import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoPopup } from "@/components/promotions/PromoPopup";
import { FloatingContactButtons } from "@/components/common/FloatingContactButtons";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shree Diagnostic Center | Pathology Lab & Blood Tests in Pune",
    template: "%s | Shree Diagnostic Center",
  },
  description:
    "Shree Diagnostic Center offers blood tests, CBC, thyroid profiles, full body health checkups, and morning home sample collection across Khed Shivapur, Katraj, and Kondhwa in Pune.",
  keywords: [
    "diagnostic center in pune",
    "pathology laboratory in pune",
    "blood test near me",
    "home blood sample collection pune",
    "cbc test in pune",
    "thyroid test in pune",
    "full body health checkup pune",
    "shree diagnostic center",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  openGraph: {
    title: "Shree Diagnostic Center | Pathology Lab & Blood Tests in Pune",
    description:
      "Blood tests, preventive health checkups, and doorstep home sample collection across Pune branches in Khed Shivapur, Katraj, and Kondhwa.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 800,
        height: 800,
        alt: "Shree Diagnostic Center Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shree Diagnostic Center | Pathology Lab & Blood Tests in Pune",
    description:
      "Blood tests, preventive health checkups, and doorstep home sample collection in Pune.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <GoogleAnalytics />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <PromoPopup />
        <FloatingContactButtons />
        <Analytics />
      </body>
    </html>
  );
}
