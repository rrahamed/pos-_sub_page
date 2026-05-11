"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

const without = [
  "Manual errors on busy days",
  "Slow stock counts and surprises",
  "Limited visibility for owners",
  "Disconnected spreadsheets",
  "Hard to train new cashiers",
];

const withPos = [
  "Reduce errors with guided billing",
  "Save time with barcode-first workflows",
  "Increase profits with margin insights",
  "Track stock accurately across branches",
  "Better business decisions from live dashboards",
];

export function BenefitsSection() {
  return (
    <SectionWrapper
      id="benefits"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="benefits-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
          Outcomes
        </p>
        <h2
          id="benefits-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          Without POS vs With Point Of Dev POS
        </h2>
        <p className="mt-4 text-slate-400">
          A practical upgrade path from ad-hoc billing to a connected inventory
          management system trusted by growing teams.
        </p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold text-slate-200">
            Without a modern POS
          </h3>
          <ul className="mt-6 space-y-4">
            {without.map((line) => (
              <li key={line} className="flex gap-3 text-slate-400">
                <X
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose-400/90"
                  aria-hidden
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 ring-1 ring-pod-primary/30"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pod-primary/25 via-transparent to-pod-accent/10"
          />
          <div className="relative">
            <h3 className="text-lg font-semibold text-white">
              With Point Of Dev POS
            </h3>
            <ul className="mt-6 space-y-4">
              {withPos.map((line) => (
                <li key={line} className="flex gap-3 text-slate-200">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
