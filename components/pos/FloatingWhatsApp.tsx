"use client";

import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const WHATSAPP_HREF = "https://wa.me/94771234567";
const PHONE_HREF = "tel:+94771234567";

export function FloatingWhatsApp() {
  return (
    <motion.div
      className="fixed bottom-24 right-4 z-50 sm:bottom-8 sm:right-6"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 18 }}
    >
      <Link
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/40 ring-2 ring-white/20 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
        aria-label="Chat on WhatsApp with Point Of Dev"
      >
        <MessageCircle className="h-7 w-7" aria-hidden />
      </Link>
    </motion.div>
  );
}

/** Sticky bottom bar on small screens for demo + call-to-action */
export function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-pod-bg/95 px-3 py-3 backdrop-blur-xl sm:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <Link
          href="#lead"
          className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-pod-primary to-pod-secondary px-3 py-3 text-center text-sm font-semibold text-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Request Free Demo
        </Link>
        <Link
          href={PHONE_HREF}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl glass-card text-pod-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pod-accent"
          aria-label="Call Point Of Dev sales"
        >
          <Phone className="h-5 w-5" aria-hidden />
        </Link>
        <Link
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="WhatsApp Point Of Dev"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
