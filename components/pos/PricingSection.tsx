"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

type Billing = "monthly" | "lifetime";

type Plan = {
  name: string;
  badge?: string;
  description: string;
  showPrice: boolean;
  monthly?: string;
  monthlyNote?: string;
  lifetime?: string;
  lifetimeNote?: string;
  highlight?: boolean;
  cta: string;
  ctaHref: string;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Online",
    badge: "Get Started",
    description: "Single outlet teams getting started with digital billing.",
    showPrice: true,
    monthly: "LKR 3,500",
    monthlyNote: "/ month · billed monthly",
    lifetime: "Starting from LKR 25,000",
    lifetimeNote: "one-time license · own it forever",
    features: [
      "1 branch, 3 users",
      "Core billing & inventory",
      "Barcode POS essentials",
      "Local + scheduled cloud backup",
      "Email support",
    ],
    cta: "Start Free Trial",
    ctaHref: "#lead",
  },
  {
    name: "Professional",
    badge: "Most Popular",
    description: "High-volume counters with advanced reporting and promotions.",
    showPrice: false,
    highlight: true,
    features: [
      "Up to 3 branches, 10 users",
      "Advanced reports & exports",
      "Discounts & promotions engine",
      "Purchase & supplier modules",
      "Priority WhatsApp support",
      "Multi-currency support",
    ],
    cta: "Contact for Pricing",
    ctaHref: "#lead",
  },
  {
    name: "Enterprise",
    description: "Multi-branch operators needing custom workflows.",
    showPrice: false,
    features: [
      "Unlimited branches & roles",
      "Custom integrations & API",
      "Dedicated success manager",
      "On-site rollout in Sri Lanka",
      "24/7 phone + WhatsApp support",
      "SLA-backed uptime guarantee",
    ],
    cta: "Talk to Sales",
    ctaHref: "#lead",
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <SectionWrapper
      id="pricing"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="pricing-heading"
    >
      <div className="flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm font-bold uppercase tracking-[0.2em] text-pod-accent"
        >
          Pricing
        </motion.p>
        <motion.h2
          id="pricing-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-5xl"
        >
          Transparent plans that{" "}
          <span className="text-gradient-pod">scale with you</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-xl text-slate-400 leading-relaxed"
        >
          Start with our Online plan at a fixed monthly rate. For Professional and Enterprise, we tailor pricing to your needs.
        </motion.p>

        {/* Billing toggle — only relevant for the Online plan */}
        <div
          className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 text-sm font-medium text-slate-300 gap-1"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            className={`rounded-full px-5 py-2 transition-all duration-200 ${
              billing === "monthly"
                ? "bg-gradient-to-r from-pod-primary to-pod-secondary text-white shadow-lg shadow-pod-primary/20"
                : "hover:text-white"
            }`}
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
          >
            Monthly
          </button>
          <button
            type="button"
            className={`rounded-full px-5 py-2 transition-all duration-200 ${
              billing === "lifetime"
                ? "bg-gradient-to-r from-pod-primary to-pod-secondary text-white shadow-lg shadow-pod-primary/20"
                : "hover:text-white"
            }`}
            onClick={() => setBilling("lifetime")}
            aria-pressed={billing === "lifetime"}
          >
            Lifetime
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.article
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${
              plan.highlight
                ? "border-pod-primary/60 bg-gradient-to-b from-pod-primary/20 to-slate-900/60 shadow-2xl shadow-pod-primary/20"
                : "glass-card border-white/8"
            }`}
          >
            {/* Badge */}
            {plan.badge && (
              <span className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                plan.highlight
                  ? "bg-pod-primary/30 text-white ring-1 ring-pod-primary/50"
                  : "bg-white/10 text-slate-300 ring-1 ring-white/20"
              }`}>
                {plan.highlight && <Sparkles className="h-3 w-3" />}
                {plan.badge}
              </span>
            )}

            {/* Plan name & description */}
            <h3 className="text-2xl font-black text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">{plan.description}</p>

            {/* Price block */}
            <div className="mt-6 min-h-[4rem]">
              {plan.showPrice ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={billing + plan.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-4xl font-black tracking-tight text-white">
                      {billing === "monthly" ? plan.monthly : plan.lifetime}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 font-medium">
                      {billing === "monthly" ? plan.monthlyNote : plan.lifetimeNote}
                    </p>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-pod-primary/10 border border-pod-primary/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5 text-pod-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">Custom Pricing</p>
                    <p className="text-xs text-slate-500">Tailored to your business size</p>
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="mt-6 border-t border-white/5" />

            {/* Features */}
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-300">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 items-start">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-pod-accent"
                    aria-hidden
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              href={plan.ctaHref}
              className={`mt-8 inline-flex items-center justify-center rounded-2xl px-4 py-3.5 text-sm font-bold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                plan.highlight
                  ? "bg-white text-slate-900 hover:bg-slate-100 shadow-lg"
                  : "border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/25"
              }`}
            >
              {plan.cta}
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center text-xs text-slate-600"
      >
        All prices are in Sri Lankan Rupees (LKR). Prices exclude taxes. Professional & Enterprise pricing discussed directly with our team.
      </motion.p>
    </SectionWrapper>
  );
}
