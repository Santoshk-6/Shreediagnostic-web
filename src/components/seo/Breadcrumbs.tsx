import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  const fullItems: BreadcrumbItem[] = [{ name: "Home", href: "/" }, ...items];
  const schema = buildBreadcrumbSchema(
    fullItems.map((i) => ({ name: i.name, url: i.href }))
  );

  return (
    <>
      <JsonLd data={schema} />
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center flex-wrap gap-1.5 text-xs ${
          dark ? "text-slate-300" : "text-slate-500"
        }`}
      >
        {fullItems.map((item, idx) => {
          const isLast = idx === fullItems.length - 1;
          return (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${
                    dark ? "text-slate-500" : "text-slate-400"
                  }`}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-semibold truncate max-w-[240px] sm:max-w-none ${
                    dark ? "text-teal-300" : "text-teal-800"
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    dark ? "hover:text-white" : "hover:text-teal-700"
                  }`}
                >
                  {idx === 0 && <Home className="w-3 h-3" />}
                  <span>{item.name}</span>
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </>
  );
}
