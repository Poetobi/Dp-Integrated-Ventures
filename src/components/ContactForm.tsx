"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface ContactFormProps {
  variant?: "full" | "compact";
  title?: string;
  eyebrow?: string;
  submitLabel?: string;
}

export function ContactForm({
  variant = "full",
  title = "Get In Touch",
  eyebrow = "Let's Talk",
  submitLabel = "Submit Now",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, website, message }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message || "Please complete all required fields and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you for reaching out. Our team will respond promptly."
      );
      setName("");
      setEmail("");
      setPhone("");
      setWebsite("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to submit right now. Please email or call us directly below."
      );
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-sage-200 p-6 sm:p-8 shadow-sm">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-brand mb-1.5">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold text-pine-950 mb-6">
        {title}
      </h2>

      {status === "success" ? (
        <div
          role="status"
          className="rounded-xl bg-sage-100 border border-emerald-brand/35 p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-6 h-6 text-emerald-brand shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-bold text-pine-950 text-lg">
                Inquiry Received
              </h3>
              <p className="mt-1 text-sm text-sage-800 leading-relaxed">
                {feedback}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="rounded-lg bg-emerald-brand px-4 py-2 text-xs font-semibold text-white hover:bg-pine-700 transition-colors"
            >
              Send another inquiry
            </button>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-brand hover:underline"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {SITE_INFO.email}
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-brand hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {SITE_INFO.phone}
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${variant}-name`}
                className="block text-xs font-semibold uppercase tracking-wide text-sage-800 mb-1.5"
              >
                Name *
              </label>
              <input
                id={`${variant}-name`}
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full rounded-xl border border-sage-200 bg-sage-50/70 px-4 py-3 text-sm text-sage-950 placeholder:text-sage-600/60 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
              />
            </div>

            <div>
              <label
                htmlFor={`${variant}-email`}
                className="block text-xs font-semibold uppercase tracking-wide text-sage-800 mb-1.5"
              >
                E-Mail *
              </label>
              <input
                id={`${variant}-email`}
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-Mail"
                className="w-full rounded-xl border border-sage-200 bg-sage-50/70 px-4 py-3 text-sm text-sage-950 placeholder:text-sage-600/60 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
              />
            </div>
          </div>

          <div
            className={
              variant === "full"
                ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                : "grid grid-cols-1 gap-4"
            }
          >
            <div>
              <label
                htmlFor={`${variant}-phone`}
                className="block text-xs font-semibold uppercase tracking-wide text-sage-800 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id={`${variant}-phone`}
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-sage-200 bg-sage-50/70 px-4 py-3 text-sm text-sage-950 placeholder:text-sage-600/60 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
              />
            </div>

            {variant === "full" && (
              <div>
                <label
                  htmlFor={`${variant}-website`}
                  className="block text-xs font-semibold uppercase tracking-wide text-sage-800 mb-1.5"
                >
                  Your Website
                </label>
                <input
                  id={`${variant}-website`}
                  name="website"
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="Your Website"
                  className="w-full rounded-xl border border-sage-200 bg-sage-50/70 px-4 py-3 text-sm text-sage-950 placeholder:text-sage-600/60 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
                />
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor={`${variant}-message`}
              className="block text-xs font-semibold uppercase tracking-wide text-sage-800 mb-1.5"
            >
              {variant === "full" ? "Your Message Here *" : "Enter Query Here *"}
            </label>
            <textarea
              id={`${variant}-message`}
              name="message"
              required
              rows={variant === "full" ? 5 : 4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                variant === "full" ? "Your Message Here" : "Enter Query Here"
              }
              className="w-full rounded-xl border border-sage-200 bg-sage-50/70 px-4 py-3 text-sm text-sage-950 placeholder:text-sage-600/60 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
            />
          </div>

          {status === "error" && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-brand px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-pine-700 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 text-lime-soft" aria-hidden="true" />
            <span>{status === "submitting" ? "Submitting..." : submitLabel}</span>
          </button>
        </form>
      )}
    </div>
  );
}
