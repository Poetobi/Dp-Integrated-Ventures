import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Compass, Eye, Mail, Phone, ShieldCheck } from "lucide-react";
import { ABOUT_CONTENT, SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { CeoProfileSection } from "@/components/CeoProfileSection";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT_CONTENT.paragraphs[0],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={ABOUT_CONTENT.eyebrow}
        title={ABOUT_CONTENT.heading}
        subtitle={SITE_INFO.tagline}
        breadcrumb="About"
        backgroundImage="/images/hero-slide-1.jpg"
        backgroundAlt="DP Integrated Ventures field engineering team"
      />

      {/* Trusted Partner Overview */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border-2 border-sage-200 shadow-lg bg-pine-900">
                <Image
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  width={1114}
                  height={744}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <ScrollReveal delay={100} className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-sage-100 border border-sage-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-brand">
                {ABOUT_CONTENT.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-pine-950">
                {ABOUT_CONTENT.heading}
              </h2>
              <div className="border-t-2 border-dashed border-emerald-brand/35" />
              <div className="space-y-4 text-base sm:text-lg text-sage-800 leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CEO Leadership Profile */}
      <CeoProfileSection variant="about" />

      {/* Our Commitment to Excellence: Vision, Mission & Core Values */}
      <section className="bg-pine-900 text-white py-16 sm:py-24 border-y border-pine-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal className="lg:col-span-7 space-y-4">
              <span className="inline-block rounded-full bg-pine-800 border border-lime-brand/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-soft">
                {ABOUT_CONTENT.commitmentEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {ABOUT_CONTENT.commitmentHeading}
              </h2>
            </ScrollReveal>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-emerald-brand/40 shadow-xl">
                <Image
                  src={ABOUT_CONTENT.secondaryImage}
                  alt={ABOUT_CONTENT.secondaryImageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vision */}
            <ScrollReveal delay={0} className="rounded-2xl bg-pine-950/80 border border-emerald-brand/40 p-7 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand/30 text-lime-brand">
                <Eye className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold tracking-wide text-lime-soft">
                {ABOUT_CONTENT.vision.title}
              </h3>
              <p className="text-sm sm:text-base text-sage-100/90 leading-relaxed">
                {ABOUT_CONTENT.vision.body}
              </p>
            </ScrollReveal>

            {/* Mission */}
            <ScrollReveal delay={90} className="rounded-2xl bg-pine-950/80 border border-emerald-brand/40 p-7 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand/30 text-lime-brand">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold tracking-wide text-lime-soft">
                {ABOUT_CONTENT.mission.title}
              </h3>
              <p className="text-sm sm:text-base text-sage-100/90 leading-relaxed">
                {ABOUT_CONTENT.mission.body}
              </p>
            </ScrollReveal>

            {/* Core Values */}
            <ScrollReveal delay={180} className="rounded-2xl bg-pine-950/80 border border-emerald-brand/40 p-7 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand/30 text-lime-brand">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold tracking-wide text-lime-soft">
                {ABOUT_CONTENT.coreValues.title}
              </h3>
              <ul className="flex flex-wrap gap-2 pt-1">
                {ABOUT_CONTENT.coreValues.values.map((val) => (
                  <li
                    key={val}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-pine-800/90 border border-emerald-brand/40 px-3 py-1.5 text-xs sm:text-sm font-semibold text-white"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-lime-brand shrink-0" aria-hidden="true" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Let's Talk / Request a Free Quote */}
      <section className="bg-sage-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-sage-200 shadow-md">
                <Image
                  src="/images/about-team.jpg"
                  alt="DP Integrated Ventures client consultation support"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className="rounded-2xl bg-pine-900 text-white p-6 space-y-4">
                <h3 className="text-lg font-bold text-lime-soft">
                  Direct Contact
                </h3>
                <div className="space-y-2.5 text-sm">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-3 text-sage-100 hover:text-lime-soft"
                  >
                    <Phone className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-center gap-3 text-sage-100 hover:text-lime-soft break-all"
                  >
                    <Mail className="w-4 h-4 text-lime-brand shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                variant="compact"
                eyebrow="Let's Talk"
                title="Request a Free Quote"
                submitLabel="Submit Now"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
