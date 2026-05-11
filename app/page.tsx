import type { Metadata } from "next";
import { CTASection } from "@/components/pos/CTASection";
import { FAQSection } from "@/components/pos/FAQSection";
import { FeaturesSection } from "@/components/pos/FeaturesSection";
import {
  FloatingWhatsApp,
  StickyMobileCTA,
} from "@/components/pos/FloatingWhatsApp";
import { HeroSection } from "@/components/pos/HeroSection";
import { IndustriesSection } from "@/components/pos/IndustriesSection";
import { BenefitsSection } from "@/components/pos/BenefitsSection";
import { PricingSection } from "@/components/pos/PricingSection";
import { ScrollProgress } from "@/components/pos/ScrollProgress";
import { SEOJsonLd } from "@/components/pos/SEOJsonLd";
import { TestimonialsSection } from "@/components/pos/TestimonialsSection";
import { HardwareSection } from "@/components/pos/HardwareSection";
import { Navbar } from "@/components/pos/Navbar";
import { Footer } from "@/components/pos/Footer";

const canonical = "https://www.pointofdev.com/pos-software";

export const metadata: Metadata = {
  title:
    "Smart POS Software in Sri Lanka | Billing, Inventory & Sales Management",
  description:
    "Powerful POS software for retail shops, supermarkets, restaurants, pharmacies, and wholesale businesses in Sri Lanka. Billing, inventory, reports, barcode, and cloud sync.",
  keywords: [
    "POS software Sri Lanka",
    "billing software Sri Lanka",
    "inventory management software",
    "supermarket POS",
    "restaurant POS",
    "pharmacy POS",
    "retail software",
    "barcode billing system",
    "Point Of Dev POS",
  ],
  alternates: { canonical },
  openGraph: {
    title:
      "Smart POS Software in Sri Lanka | Billing, Inventory & Sales Management | Point Of Dev",
    description:
      "Powerful POS software for retail shops, supermarkets, restaurants, pharmacies, and wholesale businesses in Sri Lanka. Billing, inventory, reports, barcode, and cloud sync.",
    url: canonical,
    siteName: "Point Of Dev",
    locale: "en_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Smart POS Software in Sri Lanka | Billing, Inventory & Sales Management | Point Of Dev",
    description:
      "Powerful POS software for retail shops, supermarkets, restaurants, pharmacies, and wholesale businesses in Sri Lanka.",
  },
  robots: { index: true, follow: true },
};

export default function Home() {
  return (
    <>
      <SEOJsonLd />
      <Navbar />
      <div className="relative min-h-screen w-full bg-pod-bg text-white noise-bg overflow-x-hidden">
        <ScrollProgress />
        <main>
          <HeroSection />
          <FeaturesSection />
          <IndustriesSection />
          <HardwareSection />
          <BenefitsSection />
          <PricingSection />
          <TestimonialsSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <StickyMobileCTA />
      </div>
    </>
  );
}
