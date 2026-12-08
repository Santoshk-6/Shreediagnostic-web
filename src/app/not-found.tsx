import Link from "next/link";
import { Home, Search, MapPin, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
      <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200 px-3.5 py-1 rounded-full">
        404 – Page Not Found
      </span>
      <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
        We Could Not Find That Page
      </h1>
      <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
        The diagnostic page or URL you requested may have moved. Browse our blood tests, full body health packages, or visit one of our 4 branches in Pune.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs inline-flex items-center gap-2 transition"
        >
          <Home className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          href="/services"
          className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs inline-flex items-center gap-2 transition"
        >
          <Search className="w-4 h-4 text-teal-700" />
          <span>Browse Blood Tests</span>
        </Link>
        <Link
          href="/locations"
          className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs inline-flex items-center gap-2 transition"
        >
          <MapPin className="w-4 h-4 text-teal-700" />
          <span>Our 4 Pune Branches</span>
        </Link>
        <a
          href="tel:+919028284747"
          className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-2 transition"
        >
          <Phone className="w-4 h-4 text-teal-400" />
          <span>Call +91 9028284747</span>
        </a>
      </div>
    </div>
  );
}
