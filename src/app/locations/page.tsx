import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone, Navigation, ArrowRight, Home as HomeIcon, CheckCircle2 } from "lucide-react";
import { PHYSICAL_BRANCHES } from "@/data/locations";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Our 4 Diagnostic Branches in Pune | Shree Diagnostic Center",
  description:
    "Visit Shree Diagnostic Center's 4 physical branches in Khed Shivapur (Main Branch), Rajgad Hospital, Katraj (Anand Siddhi Lab), and Kondhwa (Shriram Shopping Complex). Open daily 8:00 AM – 11:00 PM.",
  path: "/locations",
  keywords: [
    "shree diagnostic center branches",
    "diagnostic center in khed shivapur",
    "pathology lab in katraj pune",
    "blood test center in kondhwa pune",
    "rajgad hospital pathology lab",
  ],
});

export default function LocationsIndexPage() {
  return (
    <div className="space-y-14 pb-16">
      <section className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ name: "Branches & Locations", href: "/locations" }]} dark />
          <div className="max-w-3xl space-y-3 pt-2">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-900/60 px-3 py-1 rounded-full border border-teal-700">
              4 Physical Walk-In Branches in Pune
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Shree Diagnostic Center Branches
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Visit any of our four physical laboratory and hospital branches across Khed Shivapur, Katraj, and Kondhwa for walk-in blood tests, health checkups, and report assistance.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PHYSICAL_BRANCHES.map((branch, idx) => (
            <article
              key={branch.id}
              className={`rounded-3xl p-6 sm:p-8 border shadow-sm flex flex-col justify-between space-y-5 ${
                branch.isMainBranch
                  ? "bg-gradient-to-br from-teal-950 via-slate-900 to-cyan-950 text-white border-teal-800"
                  : "bg-white text-slate-900 border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block ${
                        branch.isMainBranch
                          ? "bg-teal-400 text-slate-950"
                          : "bg-teal-50 text-teal-800 border border-teal-200"
                      }`}
                    >
                      {branch.isMainBranch ? "Main Reference Branch" : `Branch ${idx + 1}`}
                    </span>
                    <h2
                      className={`text-xl font-black mt-2 ${
                        branch.isMainBranch ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {branch.name}
                    </h2>
                    <p
                      className={`text-xs font-semibold ${
                        branch.isMainBranch ? "text-teal-300" : "text-teal-700"
                      }`}
                    >
                      {branch.branchType}
                    </p>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      branch.isMainBranch
                        ? "bg-white/10 text-teal-300"
                        : "bg-teal-50 text-teal-700"
                    }`}
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>

                <p
                  className={`text-xs leading-relaxed ${
                    branch.isMainBranch ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {branch.address} – {branch.pincode}
                </p>

                <div className="space-y-1.5 text-xs pt-1">
                  <div className="flex items-center gap-2">
                    <Clock
                      className={`w-4 h-4 shrink-0 ${
                        branch.isMainBranch ? "text-teal-300" : "text-teal-700"
                      }`}
                    />
                    <span>{branch.timing}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone
                      className={`w-4 h-4 shrink-0 ${
                        branch.isMainBranch ? "text-teal-300" : "text-teal-700"
                      }`}
                    />
                    <a href="tel:+919028284747" className="font-bold hover:underline">
                      {branch.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/20 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/locations/${branch.slug}`}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs inline-flex items-center gap-1.5 transition ${
                    branch.isMainBranch
                      ? "bg-teal-400 hover:bg-teal-300 text-slate-950"
                      : "bg-teal-700 hover:bg-teal-800 text-white"
                  }`}
                >
                  <span>View Branch Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    `${branch.name}, ${branch.address}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs inline-flex items-center gap-1.5 border transition ${
                    branch.isMainBranch
                      ? "border-white/20 text-white hover:bg-white/10"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Distinction: Physical Branches vs Home Sample Collection Coverage */}
        <div className="rounded-3xl bg-teal-50/70 border border-teal-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Branches vs. Home Sample Collection Coverage</span>
            </div>
            <h2 className="text-xl font-black text-slate-900">
              Need Blood Sample Collection at Home?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The four centers above are our physical walk-in branches (open daily 8:00 AM – 11:00 PM). For doorstep sample pickup (8:00 AM – 1:00 PM in 30-minute slots), check if your postal pincode is covered.
            </p>
          </div>
          <Link
            href="/home-sample-collection#pincode"
            className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-2 whitespace-nowrap transition"
          >
            <HomeIcon className="w-4 h-4 text-teal-300" />
            <span>Check Pincode Coverage</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
