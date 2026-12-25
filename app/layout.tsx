import "./globals.css";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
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
      "Storler — Your Business. Every Operation. One Platform.",
    template: "%s | Storler",
  },
  description:
    "Run your entire business from one platform. Manage products, automatic barcodes, inventory, mobile POS, payment verification, warehouse release, staff, multiple stores, reports, and business data exports on mobile and web.",
  keywords: [
    "Storler",
    "business management software",
    "inventory management software",
    "POS software",
    "retail management system",
    "warehouse management software",
    "barcode inventory system",
    "multi-store management software",
    "sales and inventory software",
    "business management app",
    "Bluetooth thermal printer POS 58mm 80mm A4",
    "PDF Excel CSV business data export",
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
    title: "Storler — Run Your Entire Business From One Platform.",
    description:
      "Your Business. Every Operation. One Platform. Products, barcodes, inventory, mobile POS, verified payments, warehouse release, multi-store oversight, reports & data exports.",
    type: "website",
    locale: "en_US",
    siteName: "Storler",
    url: siteUrl,
    images: [
      {
        url: "/images/hero-dashboard.png",
        width: 1200,
        height: 630,
        alt: "Storler Business Management Platform Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Storler — Your Business. Every Operation. One Platform.",
    description:
      "Products, automatic barcodes, mobile POS, verified payments, warehouse release, multi-store inventory, reports & PDF/Excel/CSV exports.",
    images: ["/images/hero-dashboard.png"],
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
    logo: `${siteUrl}/storler-brand-assets/png/storler-icon-512.png`,
    description:
      "Your Business. Every Operation. One Platform. Complete business management SaaS for retail, supermarkets, wholesalers, distributors, pharmacies, warehouses, and multi-store enterprises.",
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
        <Analytics />
      </body>
    </html>
  );
}
