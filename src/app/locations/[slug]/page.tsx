import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Mail,
  Navigation,
  CheckCircle2,
  ArrowRight,
  Home as HomeIcon,
} from "lucide-react";
import { PHYSICAL_BRANCHES } from "@/data/locations";
import { buildPageMetadata, buildMedicalLabBranchSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export function generateStaticParams() {
  return PHYSICAL_BRANCHES.map((branch) => ({ slug: branch.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = PHYSICAL_BRANCHES.find((b) => b.slug === slug);
  if (!branch) {
    return buildPageMetadata({
      title: "Branch Not Found",
      description: "Requested diagnostic branch could not be found.",
      path: `/locations/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: branch.seoTitle,
    description: branch.seoDescription,
    path: `/locations/${branch.slug}`,
    keywords: [
      branch.name,
      `pathology lab in ${branch.city}`,
      `blood test ${branch.pincode}`,
      "shree diagnostic center",
      "diagnostic center in pune",
    ],
  });
}

export default async function BranchLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = PHYSICAL_BRANCHES.find((b) => b.slug === slug);
  if (!branch) notFound();

  const otherBranches = PHYSICAL_BRANCHES.filter((b) => b.slug !== branch.slug);
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(
    `${branch.name}, ${branch.address}, ${branch.pincode}`
  )}`;

  return (
    <div className="space-y-14 pb-16">
      <JsonLd data={buildMedicalLabBranchSchema(branch)} />

      {/* HERO */}
      <section className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Branches", href: "/locations" },
              { name: branch.name, href: `/locations/${branch.slug}` },
            ]}
            dark
          />

          <div className="max-w-3xl space-y-3 pt-1">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-900/60 px-3 py-1 rounded-full border border-teal-700">
              {branch.branchType}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {branch.name}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {branch.seoDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-xs inline-flex items-center gap-2 transition"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Google Maps Directions</span>
            </a>
            <a
              href="tel:+919028284747"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs inline-flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-teal-300" />
              <span>Call +91 9028284747</span>
            </a>
            <Link
              href="/home-sample-collection"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs inline-flex items-center gap-2 transition"
            >
              <HomeIcon className="w-4 h-4 text-teal-300" />
              <span>Book Home Collection</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BRANCH DETAILS & SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-xl font-black text-slate-900">
              Branch Address &amp; Contact
            </h2>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Full Address</strong>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    {branch.address} – {branch.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Opening Hours</strong>
                  <p className="text-slate-600 mt-0.5">{branch.timing}</p>
                  <p className="text-teal-700 font-semibold mt-0.5">
                    Home Sample Collection: 8:00 AM – 1:00 PM (30-min slots)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Phone &amp; WhatsApp</strong>
                  <a href="tel:+919028284747" className="text-teal-700 font-bold hover:underline block mt-0.5">
                    Call: +91 9028284747
                  </a>
                  <a
                    href="https://wa.me/917391914555"
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp: +91 7391914555</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Email</strong>
                  <a
                    href="mailto:rajgadhospitalkk@gmail.com"
                    className="text-slate-600 hover:underline mt-0.5 block"
                  >
                    rajgadhospitalkk@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-slate-900">
              Diagnostic Services Available at {branch.name}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Serving patients across <strong>{branch.areaServed}</strong>. All routine and specialized blood, urine, and preventive checkup investigations are available.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {branch.servicesOffered.map((service, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs inline-flex items-center gap-1.5 transition"
              >
                <span>Explore All Tests</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/health-packages"
                className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs inline-flex items-center gap-1.5 transition"
              >
                <span>View Full Body Packages</span>
              </Link>
            </div>
          </div>

          {/* Branch FAQs */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-slate-900">
              Frequently Asked Questions – {branch.name}
            </h2>
            <div className="space-y-3">
              {branch.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OTHER BRANCHES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h2 className="text-lg font-black text-slate-900">
          Other Shree Diagnostic Center Branches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherBranches.map((other) => (
            <Link
              key={other.id}
              href={`/locations/${other.slug}`}
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-600 transition space-y-1.5"
            >
              <h3 className="text-sm font-bold text-slate-900">{other.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-2">{other.address}</p>
              <span className="text-[11px] font-bold text-teal-700 inline-flex items-center gap-1 pt-1">
                <span>View Branch</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
