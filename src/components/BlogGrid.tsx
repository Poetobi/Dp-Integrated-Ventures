"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/site";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter articles by category">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-emerald-brand text-white shadow-sm"
                  : "bg-white border border-sage-200 text-sage-800 hover:border-emerald-brand hover:text-emerald-brand"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl bg-white border border-sage-200 overflow-hidden shadow-xs hover:border-emerald-brand/50 hover:shadow-md transition-all flex flex-col"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative block aspect-[16/10] overflow-hidden bg-pine-900"
            >
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <span className="absolute top-3 left-3 rounded-full bg-pine-950/85 border border-lime-brand/40 px-3 py-1 text-xs font-semibold text-lime-soft backdrop-blur-sm">
                {post.category}
              </span>
            </Link>

            <div className="p-6 flex-1 flex flex-col">
              <time dateTime={post.date} className="text-xs font-semibold text-sage-600">
                {post.displayDate}
              </time>
              <h2 className="mt-2 text-xl font-bold text-pine-950 leading-snug group-hover:text-emerald-brand transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 text-sm text-sage-800 leading-relaxed flex-1">
                {post.content}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-brand hover:text-pine-900"
              >
                <span>Read article</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
