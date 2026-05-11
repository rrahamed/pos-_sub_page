"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Share2, ExternalLink } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Industries", href: "#industries" },
      { label: "Benefits", href: "#benefits" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Contact Us", href: "#contact" },
      { label: "Documentation", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-pod-bg pt-20 pb-10 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-pod-accent/20 to-transparent" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pod-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-pod-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-pod-primary to-pod-secondary flex items-center justify-center shadow-lg shadow-pod-primary/20 group-hover:scale-105 transition-transform">
                <span className="text-xl font-bold text-white">P</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Point Of <span className="text-pod-accent">Dev</span>
              </span>
            </Link>
            <p className="mt-6 text-slate-400 text-sm leading-relaxed max-w-xs">
              Empowering Sri Lankan businesses with smart POS solutions, real-time inventory management, and seamless billing experiences.
            </p>
            <div className="mt-8 flex items-center gap-4">
              {[Globe, Share2, Mail, Phone].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-pod-accent/50 hover:bg-pod-accent/10 transition-all"
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {group.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-pod-accent transition-colors text-sm flex items-center gap-1 group"
                    >
                      {link.label}
                      {link.href === "#" && <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  href="tel:+94771234567"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
                >
                  <div className="h-9 w-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-pod-accent/30 group-hover:bg-pod-accent/5">
                    <Phone className="h-4 w-4 text-pod-accent" />
                  </div>
                  <span className="text-sm">+94 77 123 4567</span>
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:hello@pointofdev.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
                >
                  <div className="h-9 w-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-pod-accent/30 group-hover:bg-pod-accent/5">
                    <Mail className="h-4 w-4 text-pod-accent" />
                  </div>
                  <span className="text-sm">hello@pointofdev.com</span>
                </Link>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <div className="mt-0.5 h-9 w-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-pod-accent" />
                </div>
                <span className="text-sm leading-relaxed">
                  123 Business Hub, Galle Road,<br />Colombo 03, Sri Lanka
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © {currentYear} Point Of Dev. All rights reserved. Built with ❤️ in Sri Lanka.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Terms of Service</Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
