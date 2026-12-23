import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-sage-50 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-6">
        <span className="inline-block rounded-full bg-sage-100 border border-sage-200 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-brand">
          404
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-pine-950">
          Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-sage-800">
          The page you are looking for could not be found. Return to the homepage
          or explore our oil and gas, crew liners, and NDT inspection services.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-brand px-6 py-3 text-sm font-bold text-white hover:bg-pine-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-lime-soft" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
