import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { ScrollReveal } from "@/components/ScrollReveal";

export function BottomConsultationBand() {
  return (
    <section className="relative overflow-hidden bg-pine-900 text-white">
      <Image
        src="/images/cta-handshake.jpg"
        alt="Business partners shaking hands on consultation agreement"
        fill
        className="object-cover opacity-20"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-pine-950/95 via-pine-900/90 to-emerald-brand/75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded-full bg-pine-800 border border-lime-brand/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-lime-soft">
              {SITE_INFO.name}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Let’s work together
            </h2>
            <p className="text-base sm:text-lg text-sage-100/90 max-w-xl">
              Get in touch today and receive a complimentary consultation.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-brand px-6 py-3.5 text-sm font-bold text-pine-950 shadow-lg hover:bg-lime-soft transition-colors w-full sm:w-auto"
              >
                <span>Request a consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="group rounded-2xl bg-pine-950/70 border border-emerald-brand/40 p-5 backdrop-blur-sm hover:border-lime-brand transition-colors flex items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-brand/30 text-lime-brand">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-lime-soft">
                  Email
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-white truncate group-hover:text-lime-soft transition-colors">
                  {SITE_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="group rounded-2xl bg-pine-950/70 border border-emerald-brand/40 p-5 backdrop-blur-sm hover:border-lime-brand transition-colors flex items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-brand/30 text-lime-brand">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-lime-soft">
                  Phone
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-white group-hover:text-lime-soft transition-colors">
                  {SITE_INFO.phone}
                </p>
              </div>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
