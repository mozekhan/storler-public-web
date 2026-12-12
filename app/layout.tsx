import "./globals.css";
import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://storler.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/storler-brand-assets/png/favicon.ico" },
      { url: "/storler-brand-assets/png/storler-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/storler-brand-assets/png/storler-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/storler-brand-assets/png/storler-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/storler-brand-assets/png/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Storler — AI Business OS: POS, QR Inventory, Thermal Printing, Catalogues & BI",
    template: "%s | Storler",
  },
  description:
    "Storler is the all-in-one AI business management platform for retail, wholesale, supermarkets, pharmacies, and multi-branch chains. Includes POS, 4-stage QR anti-theft verification, 58mm/80mm Bluetooth thermal printing, multi-store inventory, AI Product Studio, 15+ PDF Catalogue & Quotation Design Studio, and AI Business Intelligence.",
  keywords: [
    "Storler",
    "POS software Nigeria",
    "POS system Africa",
    "multi-store inventory management software",
    "QR code receipt verification POS",
    "Bluetooth thermal printer POS app 58mm 80mm",
    "AI product photography studio for retail",
    "PDF product catalogue generator",
    "quotation management software with POS conversion",
    "wholesale and distributor ERP",
    "supermarket POS and warehouse release system",
    "AI business intelligence for retail",
    "store management app Android iOS",
  ],
  authors: [{ name: "Storler", url: siteUrl }],
  creator: "Storler",
  publisher: "Storler",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Storler — Run Your Entire Retail & Wholesale Business. Smarter With AI.",
    description:
      "POS, 4-Stage QR Security, 58mm/80mm Bluetooth Thermal Printing, Multi-Store Inventory, AI Product Studio, PDF Catalogues, Quotations & AI BI in one platform.",
    type: "website",
    locale: "en_US",
    siteName: "Storler",
    url: siteUrl,
    images: [
      {
        url: "/images/storler-dashboard.png",
        width: 1200,
        height: 630,
        alt: "Storler AI Business Management Platform Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Storler — AI Business OS for Retail, Wholesale & Multi-Branch Commerce",
    description:
      "POS, QR-verified warehouse release, 58mm/80mm Bluetooth thermal printing, AI Product Studio, PDF Catalogues, Quotations & AI BI.",
    images: ["/images/storler-dashboard.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Storler",
    url: siteUrl,
    logo: `${siteUrl}/images/storler-dashboard.png`,
    description:
      "All-in-one AI business management SaaS platform for retail, wholesale, pharmacies, supermarkets, and multi-branch commerce.",
    sameAs: [],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Storler",
    url: siteUrl,
    description:
      "POS, QR-verified warehouse release, multi-store inventory, AI Product Studio, Enterprise PDF Catalogues & Quotations, and AI Business Intelligence.",
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Storler",
    url: siteUrl,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Point of Sale, Inventory & Business Intelligence",
    operatingSystem: "Web, Android, iOS",
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "0",
      highPrice: "20000",
      priceCurrency: "NGN",
      offerCount: "4",
    },
    featureList: [
      "Point of Sale (POS) for Cash, Card, Bank Transfer, Mobile Money & Credit",
      "4-Stage HMAC-Signed QR Anti-Theft Workflow (Sales -> Finance -> Warehouse -> Final Invoice)",
      "58mm & 80mm Bluetooth Classic & BLE Thermal Receipt Printing with Scannable QR Codes",
      "Multi-Store & Multi-Warehouse Real-Time Inventory with Low-Stock Alerts & Partial Release",
      "Storler AI Product Studio (1200x1200 studio product photography preserving real labels)",
      "Storler Document Design Studio (15+ PDF Product Catalogue & Quotation Templates + AI Designer)",
      "Quotation Management with Live Customer Approval Links & 1-Click Sale Conversion",
      "AI Business Intelligence, True COGS Profit Margins, Cash Flow & Dead-Stock Advisor",
      "Role-Based Access Control (Super Admin, Store Manager, Sales, Finance, Warehouse)",
      "Multi-Business Switching & Multi-Currency Support (NGN, USD, GBP, EUR, KES, GHS)",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Storler and what businesses is it built for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Storler is an all-in-one AI business management platform for retail shops, supermarkets, wholesalers, distributors, pharmacies, electronics stores, fashion boutiques, and multi-branch chains. It combines POS, 4-stage QR transaction verification, 58mm/80mm Bluetooth thermal printing, multi-store inventory, AI Product Studio, Enterprise PDF Catalogue & Quotation Design Studio, and AI Business Intelligence.",
        },
      },
      {
        "@type": "Question",
        name: "How does Storler's 4-stage QR verification prevent theft and stock shrinkage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every transaction flows through tamper-proof HMAC-signed QR codes: Sales creates an order (Sales QR), Finance scans to collect payment (Payment QR), Warehouse scans to verify payment before releasing stock (Release QR), and a Final Invoice is issued with full audit logging.",
        },
      },
      {
        "@type": "Question",
        name: "Does Storler work with Bluetooth thermal receipt printers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The Storler mobile app connects directly to both Bluetooth Classic (SPP) and Bluetooth Low Energy (BLE) thermal printers, supporting aligned 58mm and 80mm receipt layouts with scannable ESC/POS QR codes.",
        },
      },
      {
        "@type": "Question",
        name: "How does the Document Design Studio (Catalogues & Quotations) work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Available on Enterprise plans across mobile and web, Storler Document Design Studio offers 15+ Product Catalogue templates and Quotation templates, brand colour and logo customization, AI template generation, print-ready PDF export, and 1-click conversion of accepted quotations into live POS sales.",
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
