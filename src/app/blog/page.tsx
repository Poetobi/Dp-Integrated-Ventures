import type { Metadata } from "next";
import { BLOG_POSTS, SITE_INFO } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { BlogGrid } from "@/components/BlogGrid";
import { BottomConsultationBand } from "@/components/BottomConsultationBand";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Blog & Latest News",
  description:
    "Latest insights from DP Integrated Ventures on oil & gas operations, crew logistics, manpower supply, NDT inspection, corrosion control, and HSE safety.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow={SITE_INFO.name}
        title="Latest News"
        subtitle={SITE_INFO.tagline}
        breadcrumb="Blog"
        backgroundImage="/images/blog-crew-logistics.jpg"
        backgroundAlt="Port crew logistics and industrial operations"
      />

      <section className="bg-sage-50 py-16 sm:py-24">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6">
          <BlogGrid posts={BLOG_POSTS} />
        </ScrollReveal>
      </section>

      <BottomConsultationBand />
    </>
  );
}
