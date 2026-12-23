"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Green Utility Strip */}
      <div className="hidden md:block bg-pine-950 text-sage-200 border-b border-pine-800/80">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between text-xs">
          <p className="font-medium text-sage-200/90 tracking-wide">
            {SITE_INFO.tagline}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-lime-soft transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-lime-soft transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-sage-300">
              <MapPin className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sage-200 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand rounded-md"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src={SITE_INFO.logos.lightSurface}
              alt={SITE_INFO.brandName}
              width={260}
              height={53}
              priority
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-sage-100 text-emerald-brand"
                      : "text-sage-800 hover:bg-sage-50 hover:text-emerald-brand"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-pine-700 transition-colors"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 text-lime-soft" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-pine-900 hover:bg-sage-100 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-sage-200 bg-white px-4 py-5 space-y-4 shadow-lg">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      active
                        ? "bg-emerald-brand text-white"
                        : "text-sage-950 hover:bg-sage-100 hover:text-emerald-brand"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-sage-200 space-y-2.5 text-sm text-sage-800">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 px-2 py-1 hover:text-emerald-brand"
              >
                <Mail className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 px-2 py-1 hover:text-emerald-brand"
              >
                <Phone className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <div className="flex items-center gap-2.5 px-2 py-1 text-sage-600">
                <MapPin className="w-4 h-4 text-emerald-brand shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-brand px-4 py-3 text-sm font-semibold text-white hover:bg-pine-700"
              >
                <span>Free Consultation</span>
                <ArrowRight className="w-4 h-4 text-lime-soft" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
