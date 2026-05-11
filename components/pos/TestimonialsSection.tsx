"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

type Review = {
  quote: string;
  name: string;
  role: string;
  city: string;
  rating: number;
};

const reviews: Review[] = [
  {
    quote:
      "Checkout time dropped sharply after we moved to Point Of Dev. Offline mode saved us during rainy-season outages.",
    name: "Tharindu Perera",
    role: "Owner",
    city: "Kandy",
    rating: 5,
  },
  {
    quote:
      "We finally trust our stock figures. The inventory management system matches the floor every night.",
    name: "Dilhani Fernando",
    role: "Operations Manager",
    city: "Colombo",
    rating: 5,
  },
  {
    quote:
      "Barcode POS with kitchen prints keeps our restaurant billing system calm even on weekends.",
    name: "Ramesh Sivakumar",
    role: "Restaurant Partner",
    city: "Galle",
    rating: 5,
  },
  {
    quote:
      "Multi-branch dashboards mean I can review performance remotely without waiting for end-of-day PDFs.",
    name: "Anuki Wijesinghe",
    role: "CFO",
    city: "Negombo",
    rating: 4,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < count ? "fill-amber-400 text-amber-400" : "text-slate-600"
          }`}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const len = reviews.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % len), [len]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + len) % len), [len]);

  useEffect(() => {
    const id = window.setInterval(next, 7000);
    return () => window.clearInterval(id);
  }, [next]);

  const active = reviews[index];

  return (
    <SectionWrapper
      id="testimonials"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
          Testimonials
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          Teams across Sri Lanka rely on our POS every day
        </h2>
      </div>
      <div className="relative mx-auto mt-12 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.figure
            key={active.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="glass-card rounded-3xl p-8 sm:p-10"
          >
            <Stars count={active.rating} />
            <blockquote className="mt-5 text-lg leading-relaxed text-slate-100 sm:text-xl">
              “{active.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm text-slate-400">
              <span className="font-semibold text-white">{active.name}</span> ·{" "}
              {active.role}
              <span className="text-slate-500"> · {active.city}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition ${
                  i === index ? "w-8 bg-pod-accent" : "w-2 bg-slate-600"
                }`}
                aria-label={`Show testimonial ${i + 1}`}
                aria-selected={i === index}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
