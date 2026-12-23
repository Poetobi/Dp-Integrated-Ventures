import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumb: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  backgroundImage,
  backgroundAlt,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-pine-950 text-white border-b border-pine-800">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        priority
        className="object-cover opacity-30"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-pine-950 via-pine-900/90 to-emerald-brand/45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-sage-200">
          <Link href="/" className="hover:text-lime-soft transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
          <span className="text-lime-soft">{breadcrumb}</span>
        </nav>

        <span className="inline-flex items-center gap-2 rounded-full bg-pine-800/90 border border-lime-brand/35 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-lime-soft mb-4">
          {eyebrow}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-sage-100/90 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
