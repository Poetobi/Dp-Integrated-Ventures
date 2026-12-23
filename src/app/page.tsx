import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import {
  ABOUT_CONTENT,
  BLOG_POSTS,
  SITE_INFO,
  TESTIMONIAL,
  WHY_CHOOSE_US,
} from "@/data/site";
import { HeroSlider } from "@/components/HeroSlider";
import { CeoProfileSection } from "@/components/CeoProfileSection";
import { ServiceIcon } from "@/components/ServiceIcon";
import { BottomConsultationBand } from "@/components/BottomConsultationBand";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      <HeroSlider />

      {/* About Us Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border-2 border-sage-200 shadow-xl bg-pine-900">
                <Image
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  width={1114}
                  height={744}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="bg-pine-950/90 border-t border-emerald-brand/40 px-6 py-4 flex items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm font-semibold text-lime-soft">
                    {SITE_INFO.tagline}
                  </p>
                </div>
              </div>
            </div>

            <ScrollReveal delay={100} className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-sage-100 border border-sage-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-brand mb-3">
                  {ABOUT_CONTENT.eyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-pine-950">
                  {ABOUT_CONTENT.heading}
                </h2>
              </div>

              <div className="border-t-2 border-dashed border-emerald-brand/35" />

              <div className="space-y-4 text-base sm:text-lg text-sage-800 leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-emerald-brand/35" />

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-brand px-6 py-3.5 text-sm font-bold text-white hover:bg-pine-700 transition-colors"
                >
                  <span>About DP Integrated Ventures</span>
                  <ArrowRight className="w-4 h-4 text-lime-soft shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sage-300 bg-sage-50 px-6 py-3.5 text-sm font-bold text-pine-900 hover:border-emerald-brand hover:bg-sage-100 transition-colors"
                >
                  <span>Our Services</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CEO Leadership Profile */}
      <CeoProfileSection variant="home" />

      {/* Why Choose Us Section */}
      <section className="bg-sage-100/75 border-y border-sage-200 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <span className="inline-block rounded-full bg-white border border-sage-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-brand">
              {SITE_INFO.name}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-pine-950">
              Why Choose Us
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 3) * 80} className="h-full">
                <article
                  className="group relative h-full rounded-2xl bg-white border border-sage-200 p-7 shadow-xs hover:border-emerald-brand/50 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-emerald-brand group-hover:bg-emerald-brand group-hover:text-white transition-colors">
                      <ServiceIcon name={item.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-sage-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-pine-950 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-sage-800 leading-relaxed flex-1">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-pine-900 px-7 py-3.5 text-sm font-bold text-white hover:bg-emerald-brand transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 text-lime-brand" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Client Testimonial Section */}
      <section className="bg-pine-900 text-white py-16 sm:py-20 border-b border-pine-800">
        <ScrollReveal className="mx-auto max-w-5xl px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-brand/30 border border-lime-brand/40 text-lime-brand mx-auto">
            <Quote className="w-6 h-6" aria-hidden="true" />
          </div>
          <blockquote className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-relaxed text-white">
            &ldquo;{TESTIMONIAL.quote}&rdquo;
          </blockquote>
          <div className="pt-2">
            <p className="text-base font-bold text-lime-soft">
              {TESTIMONIAL.author}
            </p>
            <p className="text-sm text-sage-200/80">{TESTIMONIAL.role}</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Latest News Preview */}
      <section className="bg-sage-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block rounded-full bg-sage-100 border border-sage-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-brand mb-3">
                Blog
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-pine-950">
                Latest News
              </h2>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-brand hover:text-pine-900 transition-colors"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post, idx) => (
              <ScrollReveal key={post.slug} delay={idx * 90} className="h-full">
                <article
                  className="group h-full rounded-2xl bg-white border border-sage-200 overflow-hidden shadow-xs hover:border-emerald-brand/50 hover:shadow-md transition-all flex flex-col"
                >
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-pine-900">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-pine-950/85 border border-lime-brand/40 px-3 py-1 text-xs font-semibold text-lime-soft backdrop-blur-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <time dateTime={post.date} className="text-xs font-semibold text-sage-600">
                    {post.displayDate}
                  </time>
                  <h3 className="mt-2 text-lg font-bold text-pine-950 leading-snug group-hover:text-emerald-brand transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm text-sage-800 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-brand hover:text-pine-900"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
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
