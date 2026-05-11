"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { SectionWrapper } from "@/components/pos/SectionWrapper";

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: "What is POS software?",
    a: "POS software is the system you use at checkout to scan items, calculate totals, print bills, and record payments. Modern POS also includes inventory management, purchases, and analytics.",
  },
  {
    q: "Which businesses need POS software?",
    a: "Any business that sells goods or services over a counter benefits—retail shops, supermarkets, restaurants, pharmacies, wholesale traders, and more.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Our offline POS software continues billing when connectivity drops, then syncs safely to the cloud when you are back online.",
  },
  {
    q: "Can I use barcode scanners?",
    a: "Absolutely. USB and Bluetooth scanners work with our barcode POS flows for fast item lookup and fewer manual mistakes.",
  },
  {
    q: "Is training provided?",
    a: "We train cashiers and supervisors with practical scenarios so your team is productive from day one.",
  },
  {
    q: "Do you offer installation in Sri Lanka?",
    a: "Yes. We help with hardware setup, networking checks, printer configuration, and go-live support island-wide.",
  },
  {
    q: "Can it manage multiple branches?",
    a: "Multi-branch catalogs, transfers, and consolidated reporting are supported on Professional and Enterprise plans.",
  },
  {
    q: "Is cloud backup included?",
    a: "Scheduled cloud backup is included so your transactions and inventory snapshots remain recoverable.",
  },
  {
    q: "Can reports be viewed remotely?",
    a: "Owners and finance teams can sign in to the secure web console to review sales, stock, and margins from anywhere.",
  },
  {
    q: "Do you provide support?",
    a: "Yes—24/7 support for critical issues with WhatsApp and phone channels, plus prioritized response on higher tiers.",
  },
];

function Item({
  item,
  open,
  onToggle,
}: {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="border-b border-white/10 py-1">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-white transition hover:text-pod-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
        >
          {item.q}
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-slate-400 transition ${
              open ? "rotate-180 text-pod-accent" : ""
            }`}
            aria-hidden
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed text-slate-400">
              {item.a}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper
      id="faq"
      className="mx-auto max-w-3xl px-4 py-20 sm:px-6"
      aria-labelledby="faq-heading"
    >
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-pod-accent">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          Answers for buyers evaluating POS software in Sri Lanka
        </h2>
        <p className="mt-4 text-slate-400">
          Straightforward guidance on billing software, inventory, and rollout.
        </p>
      </div>
      <div className="mt-10 glass-card rounded-3xl px-4 sm:px-6">
        {faqs.map((item, i) => (
          <Item
            key={item.q}
            item={item}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
