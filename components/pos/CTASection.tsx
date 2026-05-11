"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

const WHATSAPP = "https://wa.me/94771234567";

export function CTASection() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !phone) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(
      `POS demo request — ${business || "Business"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nBusiness: ${business}\nPhone: ${phone}\n\n${message}`,
    );
    window.location.href = `mailto:hello@pointofdev.com?subject=${subject}&body=${body}`;
    setStatus("sent");
    form.reset();
  }

  return (
    <SectionWrapper
      id="contact"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="cta-heading"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
            Get started
          </p>
          <h2
            id="cta-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Ready to Digitize Your Business?
          </h2>
          <p className="mt-4 text-slate-400">
            Tell us about your outlets and workflows—we will recommend the right
            plan and rollout approach for your{" "}
            <strong className="font-semibold text-slate-200">
              cloud-based POS
            </strong>{" "}
            journey.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#lead"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-pod-primary to-pod-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pod-primary/30 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a Free Demo
            </Link>
            <Link
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
            >
              Contact on WhatsApp
            </Link>
            <Link
              href="tel:+94771234567"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
            >
              Click to call
            </Link>
          </div>
        </div>
        <motion.div
          id="lead"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
          className="glass-card rounded-3xl p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold text-white">Request a demo</h3>
          <p className="mt-1 text-sm text-slate-400">
            We respond within one business day. Fields marked * are required.
          </p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="lead-name" className="text-sm text-slate-300">
                Your name *
              </label>
              <input
                id="lead-name"
                name="name"
                required
                autoComplete="name"
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-pod-accent/40 placeholder:text-slate-500 focus:ring-2"
                placeholder="Saman Kumara"
              />
            </div>
            <div>
              <label htmlFor="lead-business" className="text-sm text-slate-300">
                Business name
              </label>
              <input
                id="lead-business"
                name="business"
                autoComplete="organization"
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-pod-accent/40 placeholder:text-slate-500 focus:ring-2"
                placeholder="City Mart / Restaurant / Pharmacy"
              />
            </div>
            <div>
              <label htmlFor="lead-phone" className="text-sm text-slate-300">
                Phone / WhatsApp *
              </label>
              <input
                id="lead-phone"
                name="phone"
                required
                inputMode="tel"
                autoComplete="tel"
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-pod-accent/40 placeholder:text-slate-500 focus:ring-2"
                placeholder="+94 77 123 4567"
              />
            </div>
            <div>
              <label htmlFor="lead-message" className="text-sm text-slate-300">
                Message
              </label>
              <textarea
                id="lead-message"
                name="message"
                rows={4}
                className="mt-1 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-pod-accent/40 placeholder:text-slate-500 focus:ring-2"
                placeholder="Branches, users, hardware, timeline…"
              />
            </div>
            {status === "error" ? (
              <p className="text-sm text-rose-400" role="alert">
                Please add your name and phone so we can reach you.
              </p>
            ) : null}
            {status === "sent" ? (
              <p className="text-sm text-emerald-400" role="status">
                Opening your email app—send the message when ready.
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-pod-primary to-pod-secondary py-3 text-sm font-semibold text-white shadow-lg shadow-pod-primary/25 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Send inquiry
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
