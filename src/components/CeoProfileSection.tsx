import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { CEO_PROFILE } from "@/data/site";
import { ScrollReveal } from "@/components/ScrollReveal";

interface CeoProfileSectionProps {
  variant?: "home" | "about";
}

export function CeoProfileSection({ variant = "home" }: CeoProfileSectionProps) {
  const isHome = variant === "home";

  return (
    <section
      aria-labelledby="ceo-profile-heading"
      className={
        isHome
          ? "bg-white py-14 sm:py-20 lg:py-24 border-t border-sage-200"
          : "bg-sage-50 py-14 sm:py-20 lg:py-24 border-b border-sage-200"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-pine-950 text-white overflow-hidden border border-emerald-brand/40 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* CEO Portrait */}
            <div className="lg:col-span-5 relative bg-pine-900">
              <div className="relative aspect-[4/5] w-full h-full lg:min-h-[480px]">
                <Image
                  src={CEO_PROFILE.image}
                  alt={CEO_PROFILE.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-pine-950/95 via-pine-950/45 to-transparent lg:hidden"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 lg:hidden">
                  <p className="text-lg font-extrabold text-white leading-tight">
                    {CEO_PROFILE.name}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-lime-soft mt-0.5">
                    {CEO_PROFILE.role} · {CEO_PROFILE.company}
                  </p>
                </div>
              </div>
            </div>

            {/* CEO Bio Content */}
            <ScrollReveal delay={100} className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 sm:space-y-6 bg-gradient-to-br from-pine-950 via-pine-900 to-pine-800/95">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-brand/25 border border-lime-brand/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-lime-soft">
                  <Award className="w-3.5 h-3.5 text-lime-brand" aria-hidden="true" />
                  <span>{CEO_PROFILE.eyebrow}</span>
                </span>

                <h2
                  id="ceo-profile-heading"
                  className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extrabold tracking-tight text-white leading-snug"
                >
                  <span className="lg:hidden">{CEO_PROFILE.fullTitle}</span>
                  <span className="hidden lg:inline">{CEO_PROFILE.name}</span>
                </h2>
                <p className="hidden lg:block mt-1 text-sm sm:text-base font-semibold text-lime-soft">
                  {CEO_PROFILE.role}, {CEO_PROFILE.company}
                </p>
              </div>

              <div className="border-t border-dashed border-lime-brand/35" />

              <p className="text-sm sm:text-base lg:text-[17px] text-sage-100/95 leading-relaxed">
                {CEO_PROFILE.bio}
              </p>

              <ul className="flex flex-wrap gap-2 pt-1">
                {CEO_PROFILE.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-pine-950/75 border border-emerald-brand/45 px-3 py-1.5 text-xs font-semibold text-sage-100"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-lime-brand shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {isHome && (
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-brand px-6 py-3 text-sm font-bold text-pine-950 hover:bg-lime-soft transition-colors w-full sm:w-auto"
                  >
                    <span>More About Our Leadership</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
