import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Tag } from "lucide-react";
import { BLOG_POSTS, SITE_INFO } from "@/data/site";
import { BottomConsultationBand } from "@/components/BottomConsultationBand";
import { ScrollReveal } from "@/components/ScrollReveal";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="bg-sage-50">
        {/* Article Hero */}
        <header className="bg-pine-950 text-white py-14 sm:py-20 border-b border-pine-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime-soft hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Latest News</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-sage-200">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pine-800 border border-lime-brand/40 px-3 py-1 text-lime-soft">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                {post.category}
              </span>
              <time dateTime={post.date} className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
                {post.displayDate}
              </time>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </header>

        {/* Article Body */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 space-y-10">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-sage-200 shadow-lg bg-pine-900">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <ScrollReveal className="rounded-2xl bg-white border border-sage-200 p-7 sm:p-10 shadow-xs space-y-6">
            <p className="text-lg sm:text-xl text-pine-950 leading-relaxed font-medium">
              {post.content}
            </p>

            <div className="pt-6 border-t border-sage-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-sage-700">
                Published by <strong className="text-pine-950">{SITE_INFO.name}</strong>
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-pine-700 transition-colors w-full sm:w-auto"
              >
                <span>Request a consultation</span>
                <ArrowRight className="w-4 h-4 text-lime-soft" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          {/* More Articles */}
          <ScrollReveal delay={80} className="pt-6 space-y-6">
            <h2 className="text-2xl font-bold text-pine-950">More from Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-2xl bg-white border border-sage-200 p-5 hover:border-emerald-brand/50 transition-colors flex flex-col"
                >
                  <span className="text-xs font-bold text-emerald-brand">
                    {rel.category}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-pine-950 group-hover:text-emerald-brand transition-colors flex-1">
                    {rel.title}
                  </h3>
                  <span className="mt-3 text-xs font-semibold text-sage-600">
                    {rel.displayDate}
                  </span>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </article>

      <BottomConsultationBand />
    </>
  );
}
