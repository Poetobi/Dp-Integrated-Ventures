"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Anchor, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CONSULTATION_HIGHLIGHTS, HERO_SLIDES, SITE_INFO } from "@/data/site";
import { ServiceIcon } from "@/components/ServiceIcon";

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured services showcase"
      className="relative bg-pine-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Hero Banner */}
      <div className="relative min-h-[480px] sm:min-h-[580px] lg:min-h-[640px] overflow-hidden flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Shades of Green Gradient Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-pine-950/95 via-pine-900/85 to-emerald-brand/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-pine-950 via-transparent to-pine-950/40"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-12 pb-24 sm:pt-20 sm:pb-36">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-pine-800/85 border border-lime-brand/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime-soft backdrop-blur-sm">
              <Anchor className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
              <span>{SITE_INFO.name}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              {currentSlide.headline}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-sage-100/90 leading-relaxed max-w-xl">
              {currentSlide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href={currentSlide.ctaHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-lime-brand px-6 py-3.5 text-sm font-bold tracking-wide text-pine-950 shadow-lg hover:bg-lime-soft transition-colors"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sage-200/35 bg-pine-900/70 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:border-lime-brand hover:bg-pine-800 transition-colors"
              >
                <span>Free Consultation</span>
              </Link>
            </div>

            {/* Slide Controls */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sage-200/25 bg-pine-900/70 text-sage-100 hover:border-lime-brand hover:text-lime-soft transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sage-200/25 bg-pine-900/70 text-sage-100 hover:border-lime-brand hover:text-lime-soft transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-lime-brand"
                        : "w-2.5 bg-sage-200/40 hover:bg-sage-200/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Shades of Green Consultation & Quick Highlights Strip */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 -mt-12 sm:-mt-20 pb-12">
        <div className="rounded-2xl bg-pine-900 border border-emerald-brand/45 shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8 lg:px-10 lg:py-8 bg-gradient-to-r from-pine-900 via-pine-800 to-emerald-brand/35 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-emerald-brand/30">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-lime-soft mb-1">
                {SITE_INFO.name}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Need Any Help? Schedule A Consultation
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-emerald-brand shadow-sm hover:bg-sage-100 transition-colors shrink-0"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-emerald-brand/30 bg-pine-950/60">
            {CONSULTATION_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="p-6 sm:p-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-brand/25 border border-lime-brand/35 text-lime-brand">
                  <ServiceIcon name={item.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-sage-200/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
