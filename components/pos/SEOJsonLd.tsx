const SITE = "https://www.pointofdev.com";
const PAGE = `${SITE}/pos-software`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Point Of Dev",
      url: SITE,
      logo: `${SITE}/favicon.ico`,
      sameAs: ["https://www.pointofdev.com"],
      description:
        "Point Of Dev builds POS software, billing systems, and business automation for companies in Sri Lanka.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Point Of Dev POS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Web, Tablet",
      offers: {
        "@type": "Offer",
        priceCurrency: "LKR",
        availability: "https://schema.org/InStock",
        url: PAGE,
      },
      description:
        "Cloud-based POS software in Sri Lanka with offline POS software support, barcode POS, inventory management system, and retail management software features.",
      provider: { "@id": `${SITE}/#organization` },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "48",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is POS software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "POS (Point of Sale) software helps you record sales, print bills, manage inventory, and view reports from one system—ideal for retail, restaurants, and wholesale in Sri Lanka.",
          },
        },
        {
          "@type": "Question",
          name: "Which businesses need POS software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Retail stores, supermarkets, restaurants, pharmacies, hardware shops, wholesale traders, fashion outlets, and electronics shops benefit from billing software and inventory control.",
          },
        },
        {
          "@type": "Question",
          name: "Does it work offline?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our offline POS software queues sales locally and syncs when you are back online so billing never stops during outages.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use barcode scanners?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Barcode POS workflows speed up checkout and reduce pricing mistakes with supported USB and Bluetooth scanners.",
          },
        },
        {
          "@type": "Question",
          name: "Is training provided?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We provide onboarding, staff training, and best-practice guides so your team adopts the POS quickly.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer installation in Sri Lanka?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our team supports on-site installation, configuration, and go-live assistance across Sri Lanka.",
          },
        },
        {
          "@type": "Question",
          name: "Can it manage multiple branches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Multi-branch inventory and consolidated reporting help you operate several locations with centralized visibility.",
          },
        },
        {
          "@type": "Question",
          name: "Is cloud backup included?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Plans include scheduled cloud backup so your sales and stock data stay protected.",
          },
        },
        {
          "@type": "Question",
          name: "Can reports be viewed remotely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Managers can review sales, stock, and profit reports securely from the web dashboard on any device.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer 24/7 support channels including WhatsApp and phone for critical issues.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "POS Software",
          item: PAGE,
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${PAGE}#localbusiness`,
      name: "Point Of Dev — POS Software Sri Lanka",
      url: PAGE,
      telephone: "+94771234567",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
  ],
};

export function SEOJsonLd() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
