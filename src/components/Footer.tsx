import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SERVICES_LIST, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-pine-950 text-sage-100 border-t-4 border-emerald-brand">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src={SITE_INFO.logos.darkSurface}
                alt={SITE_INFO.brandName}
                width={260}
                height={53}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-soft">
              {SITE_INFO.tagline}
            </p>
            <p className="text-sm leading-relaxed text-sage-200/85 max-w-sm">
              At DP Integrated Ventures, we specialize in delivering critical support
              services to the oil and gas industry with unmatched reliability, safety,
              and quality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sage-200/80 hover:text-lime-soft transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sage-200/80 hover:text-lime-soft transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-start gap-3 text-sage-200/90 hover:text-lime-soft transition-colors"
                >
                  <Phone className="w-4 h-4 text-lime-brand mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-start gap-3 text-sage-200/90 hover:text-lime-soft transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-lime-brand mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sage-200/85">
                <MapPin className="w-4 h-4 text-lime-brand mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-rich transition-colors"
            >
              <span>Request a consultation</span>
              <ArrowRight className="w-4 h-4 text-lime-soft" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-pine-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-300/80">
          <p>
            &copy; {new Date().getFullYear()} {SITE_INFO.brandName}. All rights reserved.
          </p>
          <p>{SITE_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
