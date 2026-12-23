import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { FAQ_ITEMS, SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about DP Integrated Ventures services across oil & gas, international manpower support, NDT inspection methods, safety compliance, and project delivery.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Feel free to contact us"
        title="Do You Have Any Questions?"
        subtitle={SITE_INFO.tagline}
        breadcrumb="FAQ"
        backgroundImage="/images/blog-safety.jpg"
        backgroundAlt="Oil and gas safety and engineering inspection"
      />

      <section className="bg-sage-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ScrollReveal className="lg:col-span-7">
              <FaqAccordion items={FAQ_ITEMS} />
            </ScrollReveal>

            <ScrollReveal delay={100} className="lg:col-span-5 space-y-6">
              <ContactForm
                variant="compact"
                eyebrow="Feel free to contact us"
                title="Quick Contact !"
                submitLabel="Submit Now"
              />

              <div className="rounded-2xl bg-pine-900 text-white p-7 border border-emerald-brand/40 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-lime-soft">
                  Have any Questions?
                </p>
                <h2 className="text-2xl font-extrabold text-white">
                  Call us Today!
                </h2>
                <div className="space-y-2.5 pt-1">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-3 text-lg font-bold text-lime-brand hover:text-lime-soft transition-colors"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>{SITE_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-center gap-3 text-sm font-medium text-sage-100 hover:text-lime-soft transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
