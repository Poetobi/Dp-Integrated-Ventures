import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, PhoneCall } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact DP Integrated Ventures at ${SITE_INFO.address}, call ${SITE_INFO.phone}, or email ${SITE_INFO.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Let's Talk"
        title="Get In Touch"
        subtitle="Get in touch today and receive a complimentary consultation."
        breadcrumb="Contact"
        backgroundImage="/images/cta-handshake.jpg"
        backgroundAlt="Partnership consultation handshake"
      />

      {/* Contact Info Cards */}
      <section className="bg-sage-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={SITE_INFO.phoneHref}
              className="group rounded-2xl bg-white border border-sage-200 p-7 shadow-xs hover:border-emerald-brand/50 hover:shadow-md transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-emerald-brand group-hover:bg-emerald-brand group-hover:text-white transition-colors mb-5">
                <Phone className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-brand">
                Phone Number
              </p>
              <p className="mt-2 text-lg sm:text-xl font-bold text-pine-950">
                {SITE_INFO.phone}
              </p>
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="group rounded-2xl bg-white border border-sage-200 p-7 shadow-xs hover:border-emerald-brand/50 hover:shadow-md transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-emerald-brand group-hover:bg-emerald-brand group-hover:text-white transition-colors mb-5">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-brand">
                Email Address
              </p>
              <p className="mt-2 text-lg font-bold text-pine-950 break-all">
                {SITE_INFO.email}
              </p>
            </a>

            <div className="rounded-2xl bg-white border border-sage-200 p-7 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-emerald-brand mb-5">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-brand">
                Office Address
              </p>
              <p className="mt-2 text-lg sm:text-xl font-bold text-pine-950">
                {SITE_INFO.address}
              </p>
            </div>
          </ScrollReveal>

          {/* Consultation Form + Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-sage-200 shadow-lg bg-pine-900">
                <Image
                  src="/images/contact-consultation.jpg"
                  alt="DP Integrated Ventures consultation discussion"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-pine-950/90 via-pine-950/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 space-y-3 text-white">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Available 24/7 — We are ready to support you around the clock.
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PhoneCall className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      Immediate Response — Rapid, professional support.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <ScrollReveal delay={100} className="lg:col-span-7">
              <ContactForm
                variant="full"
                eyebrow="Let's Talk"
                title="Get In Touch"
                submitLabel="Submit Now"
              />
            </ScrollReveal>
          </div>

          {/* Office Map */}
          <div className="rounded-3xl overflow-hidden border-2 border-sage-200 bg-white shadow-sm">
            <div className="bg-pine-900 px-6 py-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-lime-brand" aria-hidden="true" />
                <span className="text-sm font-bold">{SITE_INFO.address}</span>
              </div>
              <span className="text-xs font-semibold text-lime-soft">
                {SITE_INFO.name}
              </span>
            </div>
            <iframe
              title="DP Integrated Ventures Office Location - 24 Randle Road Apapa, Lagos"
              src={SITE_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-80 sm:h-96 border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
