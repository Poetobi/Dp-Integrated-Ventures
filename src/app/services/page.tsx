import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_LIST, SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ServiceIcon } from "@/components/ServiceIcon";
import { BottomConsultationBand } from "@/components/BottomConsultationBand";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Oil & Gas Solutions, Crew Liners & Logistics, Project Management, Inspection & Repair Services (NDT), Manpower Supply, Corrosion Management, QA/QC, and Safety Risk Assessment.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={SITE_INFO.name}
        title="Our Services"
        subtitle="Our Experts always ready to work with you."
        breadcrumb="Services"
        backgroundImage="/images/services-banner.jpg"
        backgroundAlt="Oil and gas industrial facility operations"
      />

      {/* Project Start Banner */}
      <section className="bg-emerald-brand text-white border-b border-pine-700">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Any plan to start a project
            </h2>
            <p className="mt-1 text-sm sm:text-base text-sage-100">
              Our Experts always ready to work with you.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-brand px-6 py-3.5 text-sm font-bold text-pine-950 shadow-sm hover:bg-lime-soft transition-colors shrink-0 w-full sm:w-auto"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </section>

      {/* Services Grid */}
      <section className="bg-sage-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_LIST.map((service, idx) => (
              <ScrollReveal key={service.id} delay={(idx % 2) * 90} className="h-full">
                <article
                  id={service.id}
                  className="group h-full scroll-mt-28 rounded-2xl bg-white border border-sage-200 overflow-hidden shadow-xs hover:border-emerald-brand/55 hover:shadow-lg transition-all flex flex-col"
                >
                <div className="relative aspect-[16/9] overflow-hidden bg-pine-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-pine-950/75 via-pine-950/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-brand text-lime-soft border border-lime-brand/40 shadow-md">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-pine-950/80 border border-sage-200/20 px-3 py-1 text-xs font-bold text-lime-soft">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-xl sm:text-2xl font-bold text-pine-950 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-sage-800 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <div className="mt-6 pt-5 border-t border-sage-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-brand hover:text-pine-900 transition-colors"
                    >
                      <span>Request a consultation</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <BottomConsultationBand />
    </>
  );
}
