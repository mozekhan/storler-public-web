"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { APP_DOWNLOADS } from "@/lib/app-downloads";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  ShieldCheck,
  Zap,
  Users,
  Package,
  Receipt,
  Globe,
  Check,
  Smartphone,
  Download,
  Store,
  TrendingUp,
  ChevronDown,
  Play,
  Wallet,
  Sparkles,
  BookOpen,
  FileText,
  Brain,
  Crown,
  Camera,
  ArrowRightCircle,
  QrCode,
  Printer,
  CreditCard,
  Building2,
  Pill,
  Cpu,
  Shirt,
  Hammer,
  ShoppingCart,
} from "lucide-react";

const FALLBACK_PLANS = [
  {
    code: "FREE",
    name: "Free",
    priceNGN: 0,
    priceUSD: 0,
    interval: "forever",
    description: "For individual shop owners getting started.",
    featuresList: [
      "1 business, 1 store",
      "Up to 30 products",
      "Unlimited POS sales & QR receipts",
      "58mm & 80mm Bluetooth thermal printing",
      "Basic sales & stock reports",
    ],
    cta: "Start free",
  },
  {
    code: "BASIC",
    name: "Basic",
    priceNGN: 3500,
    priceUSD: 5,
    interval: "per month",
    description: "For growing shops needing team & credit control.",
    featuresList: [
      "Up to 500 products & 3 staff",
      "Full inventory & expense tracking",
      "Customer & supplier credit ledger",
      "4-stage QR payment & release workflow",
      "CSV exports & 14-day free trial",
    ],
    cta: "Start 14-day trial",
  },
  {
    code: "PRO",
    name: "Professional",
    priceNGN: 8500,
    priceUSD: 12,
    interval: "per month",
    highlighted: true,
    description: "For multi-branch businesses scaling with AI & BI.",
    featuresList: [
      "Up to 3 stores & 3 warehouses",
      "Unlimited products & 10 staff",
      "AI Product Studio (50 enhancements/mo)",
      "AI Business Intelligence & Advisor",
      "Custom product fields & multi-branch analytics",
    ],
    cta: "Upgrade to Pro",
  },
  {
    code: "ENTERPRISE",
    name: "Enterprise",
    priceNGN: 20000,
    priceUSD: 30,
    interval: "per month",
    description: "For chains, distributors, wholesalers & franchises.",
    featuresList: [
      "Unlimited stores, warehouses & staff",
      "AI Product Studio (500+ enhancements/mo)",
      "Document Design Studio: 15+ PDF Catalogues & AI",
      "Quotation Designer & 1-click Sale conversion",
      "Enterprise Web Portal, API access & Tax Center",
    ],
    cta: "Start Enterprise",
  },
];

const CORE_FEATURES = [
  {
    icon: ShoppingCart,
    title: "Fast Point of Sale (POS)",
    tag: "Core",
    description:
      "Record cash, card, bank transfer, mobile money, and credit sales in seconds on Android and iOS with automatic totals, tax, and change calculation.",
  },
  {
    icon: QrCode,
    title: "4-Stage QR Anti-Theft Workflow",
    tag: "Security",
    description:
      "HMAC-signed QR codes connect Sales -> Finance -> Warehouse -> Final Invoice so no item leaves your store without verified payment and staff accountability.",
  },
  {
    icon: Printer,
    title: "58mm & 80mm Bluetooth Printing",
    tag: "Hardware",
    description:
      "Connect Classic or BLE thermal printers directly from the mobile app to print aligned 58mm/80mm receipts with crisp, scannable ESC/POS QR codes.",
  },
  {
    icon: Boxes,
    title: "Multi-Store & Warehouse Inventory",
    tag: "Operations",
    description:
      "Track real-time stock across every branch and warehouse with low-stock alerts, reorder levels, partial-release tracking, and inter-branch stock transfers.",
  },
  {
    icon: Sparkles,
    title: "Storler AI Product Studio",
    tag: "Pro & Enterprise",
    description:
      "Snap raw counter photos on your phone and render crisp 1200x1200 studio visuals across 12 retail profiles while preserving 100% of real labels and packaging.",
  },
  {
    icon: BookOpen,
    title: "Product Catalogue Design Studio",
    tag: "Enterprise",
    description:
      "Generate print-ready multi-page PDF catalogues from 15+ industry templates or AI-generated designs with your logo, brand colours, live pricing, and stock filters.",
  },
  {
    icon: FileText,
    title: "Quotation Designer & 1-Click Sale",
    tag: "Enterprise",
    description:
      "Create branded business proposals with tax, discounts, and validity dates, share live approval links, and convert accepted quotes into POS sales in one click.",
  },
  {
    icon: Brain,
    title: "AI Business Intelligence & Accounting",
    tag: "Pro & Enterprise",
    description:
      "Monitor true COGS profit margins, cash liquidity, expenses, dead stock, and receivables—paired with an AI Advisor grounded directly in your real records.",
  },
  {
    icon: Wallet,
    title: "Customer & Credit Ledger",
    tag: "Finance",
    description:
      "Manage customer profiles, purchase history, credit balances, partial repayments, and supplier payables with clear aging and collection tracking.",
  },
  {
    icon: Users,
    title: "Role-Based Access Control (RBAC)",
    tag: "Teams",
    description:
      "Assign dedicated roles—Super Admin, Store Manager, Sales Attendant, Finance/Cashier, and Warehouse Staff—with strict store isolation and audit trails.",
  },
  {
    icon: Globe,
    title: "Multi-Business & Multi-Currency",
    tag: "Scale",
    description:
      "Run multiple businesses under one login with per-business currency settings (NGN, USD, GBP, EUR, KES, GHS), tax rules, and branded receipts.",
  },
  {
    icon: Smartphone,
    title: "Mobile App + Enterprise Web Portal",
    tag: "Omnichannel",
    description:
      "Equip floor staff with the Android/iOS app for POS, QR scanning, and printing while executives run analytics, catalogues, and quotations from the web portal.",
  },
];

const QR_PIPELINE_STEPS = [
  {
    step: "01",
    role: "Sales Attendant",
    title: "Create Sale & Print Sales QR",
    detail:
      "Staff adds items in POS, confirms quantities, and prints a 58mm/80mm receipt carrying a signed Sales QR code.",
    color: "bg-indigo-50 text-[#5145CD]",
  },
  {
    step: "02",
    role: "Finance / Cashier",
    title: "Scan Sales QR & Collect Payment",
    detail:
      "Cashier scans the Sales QR, records Cash, Card, Transfer, or Credit payment, and issues a signed Payment QR receipt.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    step: "03",
    role: "Warehouse Staff",
    title: "Scan Payment QR & Release Stock",
    detail:
      "Warehouse scans the Payment QR to verify payment, releases full or partial items, and auto-deducts real-time inventory.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    step: "04",
    role: "Customer & Audit",
    title: "Final Verified Invoice & BI Sync",
    detail:
      "Final invoice is issued, revenue and COGS update live in Business Intelligence, and every handoff is logged permanently.",
    color: "bg-blue-50 text-blue-700",
  },
];

const INDUSTRIES = [
  {
    icon: ShoppingCart,
    name: "Supermarkets & Retail",
    detail: "Fast POS checkout, barcode/SKU lookup, thermal receipts, and promo catalogues.",
  },
  {
    icon: Building2,
    name: "Wholesalers & Distributors",
    detail: "Bulk price lists, B2B quotations, warehouse release verification, and credit ledgers.",
  },
  {
    icon: Pill,
    name: "Pharmacies & Healthcare",
    detail: "Clean-white product imagery, strict stock control, multi-branch inventory, and audit logs.",
  },
  {
    icon: Cpu,
    name: "Electronics & Phones",
    detail: "High-value QR payment verification, spec-rich catalogues, and warranty invoices.",
  },
  {
    icon: Shirt,
    name: "Fashion & Lifestyle",
    detail: "AI Product Studio lookbooks, variant tracking, and shareable WhatsApp PDF catalogues.",
  },
  {
    icon: Hammer,
    name: "Building Materials & Hardware",
    detail: "Partial stock release tracking (collect balance later), proforma quotes, and multi-yard stock.",
  },
];

const FAQS = [
  {
    question: "What is Storler and what businesses is it built for?",
    answer:
      "Storler is an all-in-one AI business management platform for retail shops, supermarkets, wholesalers, distributors, pharmacies, electronics stores, fashion boutiques, and multi-branch chains. It combines POS, 4-stage QR transaction verification, 58mm/80mm Bluetooth thermal printing, multi-store inventory, AI Product Studio, Enterprise PDF Catalogue & Quotation Design Studio, and AI Business Intelligence.",
  },
  {
    question: "How does Storler's 4-stage QR verification prevent theft and stock shrinkage?",
    answer:
      "Every transaction flows through tamper-proof HMAC-signed QR codes: Sales creates an order (Sales QR) -> Finance scans to collect payment (Payment QR) -> Warehouse scans to verify payment before releasing stock (Release QR) -> Final Invoice is issued. Warehouse staff can also record partial releases while automatically tracking the remaining balance owed.",
  },
  {
    question: "Does Storler work with Bluetooth thermal receipt printers?",
    answer:
      "Yes. The Storler mobile app connects directly to both Bluetooth Classic (SPP) and Bluetooth Low Energy (BLE) thermal printers, supporting aligned 58mm (32-char) and 80mm (48-char) receipt layouts with scannable native ESC/POS QR codes.",
  },
  {
    question: "Is there really a free plan?",
    answer:
      "Yes. Storler's Free plan is free forever with no credit card required—ideal for single-store owners getting started with POS, QR receipts, and basic reports. Paid plans also include a 14-day free trial.",
  },
  {
    question: "What is Storler AI Product Studio?",
    answer:
      "Included on Professional and Enterprise plans, AI Product Studio converts raw phone counter photos into crisp 1200x1200 studio product images across 12 retail profiles—removing clutter and balancing lighting while strictly preserving real packaging, logos, and label text.",
  },
  {
    question: "How does the Document Design Studio (Catalogues & Quotations) work?",
    answer:
      "Available on Enterprise plans across mobile and web, the Document Design Studio offers 15+ professionally designed Product Catalogue templates and Quotation templates, brand colour & logo customization, AI template generation/editing, live preview, print-ready PDF export, and 1-click conversion of accepted quotations into live POS sales.",
  },
  {
    question: "Can I manage multiple stores, warehouses, and currencies?",
    answer:
      "Yes. You can manage multiple branches and warehouses from one dashboard, transfer stock between locations, switch between multiple businesses, and configure NGN, USD, GBP, EUR, KES, or GHS per business.",
  },
  {
    question: "Does Storler AI Business Intelligence use my real business records?",
    answer:
      "Yes. Storler BI computes revenue, true COGS profit, cash liquidity, dead stock, receivables, and branch performance directly from your recorded sales, expenses, purchases, and stock movements—never fabricated estimates.",
  },
];

export default function HomePage() {
  const [studioTab, setStudioTab] = useState<"after" | "before">("after");
  const [studioSample, setStudioSample] = useState<1 | 2>(1);
  const [studioStyle, setStudioStyle] = useState("AUTO STUDIO");
  const [catalogueTpl, setCatalogueTpl] = useState("CLASSIC BUSINESS");
  const [livePlans, setLivePlans] = useState<any[]>(FALLBACK_PLANS);
  const [rawPlans, setRawPlans] = useState<any[]>([]);
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");

  useEffect(() => {
    api
      .get("/public/plans")
      .then((res) => {
        const rows = res.data?.data;
        if (Array.isArray(rows) && rows.length > 0) {
          const mapped = rows.map((p: any) => {
            const fb = FALLBACK_PLANS.find((f) => f.code === p.code);
            const feats = p.features || {};
            const lims = p.limits || {};
            const list: string[] = [];
            list.push(
              lims.stores === -1
                ? "Unlimited stores & warehouses"
                : `Up to ${lims.stores ?? 1} store${lims.stores === 1 ? "" : "s"}${lims.warehouses ? ` & ${lims.warehouses} warehouse${lims.warehouses === 1 ? "" : "s"}` : ""}`
            );
            list.push(
              lims.products === -1
                ? "Unlimited products"
                : `Up to ${lims.products ?? 30} products`
            );
            list.push(
              lims.staff === -1
                ? "Unlimited staff & granular RBAC"
                : `Up to ${lims.staff ?? 1} staff account${lims.staff === 1 ? "" : "s"}`
            );
            list.push(
              lims.customers === -1
                ? "Unlimited customers & groups"
                : `Up to ${lims.customers ?? 30} customers`
            );
            if (feats.customPricing) {
              list.push("Universal Pricing Engine (Multi-List, Quantity Tiers, Agreements & Approvals)");
            } else {
              list.push("Standard Fixed Product Pricing (POS)");
            }
            if (feats.warehouseManagement)
              list.push("Multi-Warehouse Release Queue & Stock Transfers");
            if (feats.aiProductStudio) {
              const q = lims.aiEnhancementsPerMonth;
              list.push(
                q === -1
                  ? "Unlimited AI Product Studio"
                  : `AI Product Studio (${q || 50}/mo)`
              );
            }
            if (feats.productCatalogue)
              list.push("Document Design Studio (PDF Catalogues & Share Links)");
            if (feats.quotationManagement)
              list.push("Quotation Designer & Sale Conversion");
            if (feats.advancedReports)
              list.push("AI Business Intelligence & Advanced Reports");
            if (feats.enterpriseDashboard)
              list.push("Enterprise Web Dashboard");
            if (feats.apiAccess) list.push("API Access & Priority Support");
            return {
              code: p.code,
              name: p.name || fb?.name || p.code,
              priceNGN: p.priceNGN ?? fb?.priceNGN ?? 0,
              priceUSD: p.priceUSD ?? fb?.priceUSD ?? 0,
              interval:
                p.code === "FREE"
                  ? "forever"
                  : (p.interval || "MONTHLY")
                      .toLowerCase()
                      .replace("monthly", "per month")
                      .replace("yearly", "per year"),
              description: p.description || fb?.description || "",
              highlighted: typeof p.isHighlighted === "boolean" ? p.isHighlighted : p.code === "PRO",
              featuresList: list.length >= 3 ? list : fb?.featuresList || [],
              cta: p.ctaLabel || fb?.cta || "Get started",
            };
          });
          setRawPlans(rows);
          setLivePlans(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#172033]">
      {/* ============================================================
          HERO SECTION — Compact, High-Conversion, SEO-Rich
         ============================================================ */}
      <section className="relative overflow-hidden bg-[#F7F7FF]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-purple-200/30 blur-[90px]" />

        <div className="container-wide relative grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-10 lg:py-14">
          {/* HERO COPY */}
          <div className="relative z-10">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[11px] font-bold text-[#5145CD] shadow-xs">
              <Sparkles size={13} />
              POS · 4-Stage QR Security · AI Studio · Catalogues · Quotations · BI
            </div>

            <h1 className="max-w-xl text-3xl font-extrabold leading-[1.14] tracking-tight text-[#172033] sm:text-4xl lg:text-[40px]">
              Run your entire retail &amp; wholesale business.{" "}
              <span className="text-[#5145CD]">Smarter with AI.</span>
            </h1>

            <p className="mt-3.5 max-w-lg text-sm leading-6 text-gray-600 sm:text-[15px]">
              Storler unites fast Point of Sale, tamper-proof QR payment &amp;
              warehouse release verification, 58mm/80mm Bluetooth thermal
              printing, multi-branch inventory, AI Product Studio, branded PDF
              catalogues &amp; quotations, and real-time AI Business Intelligence
              in one connected mobile + web platform.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5145CD] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-[#4035B5]"
              >
                Start free forever
                <ArrowRight size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD]"
              >
                See how it works
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-600" />
                Free plan forever
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-600" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-600" />
                Android, iOS &amp; Enterprise Web
              </span>
            </div>

            {/* QUICK APP DOWNLOADS */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-indigo-100 pt-4">
              <a
                href={APP_DOWNLOADS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#172033] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#303D56]"
              >
                <Play size={13} fill="white" />
                Google Play
              </a>

              <a
                href={APP_DOWNLOADS.appleStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#172033] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#303D56]"
              >
                <Smartphone size={13} />
                App Store
              </a>

              <a
                href={APP_DOWNLOADS.apk}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#5145CD]/40 bg-white px-3 py-2 text-xs font-semibold text-[#5145CD] transition hover:bg-indigo-50"
              >
                <Download size={13} />
                Android APK
              </a>
            </div>
          </div>

          {/* HERO SLIDESHOW PREVIEW */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="pointer-events-none absolute inset-6 rounded-full bg-[#5145CD]/15 blur-[70px]" />
            <div className="relative aspect-[5/4] w-full overflow-hidden">
              <div className="hero-slide hero-slide-one">
                <img
                  src="/images/hero-dashboard.png"
                  alt="Storler mobile dashboard, live sales analytics, and AI Business Adviser"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="hero-slide hero-slide-two">
                <img
                  src="/images/hero-pos.png"
                  alt="Storler POS checkout, 4-stage QR receipt verification, and warehouse release queue"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="hero-slide hero-slide-three">
                <img
                  src="/images/hero-inventory.png"
                  alt="Storler multi-store inventory, Universal Pricing Engine, and Document Design Studio"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="absolute -left-4 top-8 z-20 hidden items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 shadow-lg sm:flex">
              <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                <QrCode size={16} />
              </div>
              <div>
                <p className="text-[10px] font-medium text-gray-500">4-Stage QR Security</p>
                <p className="text-xs font-bold text-[#172033]">Zero Unverified Exits</p>
              </div>
            </div>

            <div className="absolute -bottom-3 right-0 z-20 hidden items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 shadow-lg sm:flex">
              <div className="rounded-lg bg-indigo-100 p-2 text-[#5145CD]">
                <TrendingUp size={16} />
              </div>
              <div>
                <p className="text-[10px] font-medium text-gray-500">AI Business Intelligence</p>
                <p className="text-xs font-bold text-[#172033]">Live Profit &amp; Stock Sync</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ALL STORLER FEATURES (12 MODULES)
         ============================================================ */}
      <section id="features" className="scroll-mt-16 py-12 lg:py-16">
        <div className="container-wide">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              Complete Platform Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172033] sm:text-3xl">
              Every tool your business needs — connected in one OS.
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Replace disconnected POS apps, spreadsheets, photo editors, and PDF
              builders with one unified platform engineered for modern commerce.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className="group rounded-xl border border-gray-100 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100/50"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] transition group-hover:bg-[#5145CD] group-hover:text-white">
                      <Icon size={19} />
                    </div>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-bold text-gray-600">
                      {f.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#172033]">{f.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-gray-600">
                    {f.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW STORLER WORKS — 4-STAGE QR PIPELINE + 3-STEP ONBOARDING
         ============================================================ */}
      <section
        id="how-it-works"
        className="scroll-mt-16 border-y border-indigo-100/70 bg-[#F8F9FE] py-12 lg:py-16"
      >
        <div className="container-wide">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              How Storler Works
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172033] sm:text-3xl">
              End-to-end QR verification from checkout to warehouse release.
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Eliminate unverified exits, cashier discrepancies, and stock
              leakage with Storler&apos;s cryptographic 4-stage order workflow.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {QR_PIPELINE_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-gray-200/70 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${s.color}`}
                  >
                    {s.role}
                  </span>
                  <span className="text-xl font-extrabold text-indigo-100">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172033]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-gray-600">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Step Onboarding Strip */}
          <div className="mt-8 rounded-2xl border border-indigo-100 bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#5145CD]">
                  Go live in under 5 minutes
                </span>
                <h3 className="mt-1 text-lg font-extrabold text-[#172033]">
                  Three steps to launch your workspace
                </h3>
              </div>

              <div className="grid flex-1 gap-3 sm:grid-cols-3 lg:max-w-2xl">
                {[
                  { n: "1", t: "Create free account", d: "Sign up & register your business." },
                  { n: "2", t: "Add products & staff", d: "Set stock, prices & team roles." },
                  { n: "3", t: "Sell, print & scale", d: "Print QR receipts & track live BI." },
                ].map((item) => (
                  <div
                    key={item.n}
                    className="flex items-start gap-2.5 rounded-lg bg-[#F7F7FF] p-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5145CD] text-xs font-bold text-white">
                      {item.n}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#172033]">{item.t}</p>
                      <p className="text-[11px] text-gray-500">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          AI & ENTERPRISE STUDIO SUITE (Interactive)
         ============================================================ */}
      <section className="py-12 lg:py-16">
        <div className="container-wide space-y-8">
          {/* 1. AI PRODUCT STUDIO */}
          <div className="grid items-center gap-6 rounded-2xl border border-indigo-100 bg-[#F8F9FE] p-6 lg:grid-cols-2 lg:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-[#5145CD]">
                <Sparkles size={12} /> PRO &amp; ENTERPRISE
              </span>
              <h2 className="mt-2.5 text-2xl font-extrabold text-[#172033]">
                Storler AI Product Studio. Studio photography from any phone.
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Snap a product on your shop counter. Storler detects the
                category across 12 retail profiles, removes background clutter,
                balances studio lighting, and renders crisp 1200×1200 images—
                while preserving 100% of your real packaging, logos, and text.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  "AUTO STUDIO",
                  "CLEAN WHITE",
                  "PREMIUM STUDIO",
                  "NATURAL LIGHTING",
                  "LIFESTYLE",
                ].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStudioStyle(st)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      studioStyle === st
                        ? "bg-[#5145CD] text-white"
                        : "border border-gray-200 bg-white text-gray-700 hover:border-indigo-300"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <ul className="mt-4 space-y-1.5 text-xs text-gray-600">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600" />
                  Pharmaceuticals &amp; regulated goods default to strict clean white
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600" />
                  Before / After review with Approve, Regenerate, or Restore Original
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600" />
                  Feeds directly into POS, Product Catalogues, and Quotations
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-md">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Studio Preview · Sample {studioSample}
                </span>
                <div className="inline-flex rounded-lg bg-gray-100 p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setStudioTab("before")}
                    className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                      studioTab === "before"
                        ? "bg-white text-gray-900 shadow-xs"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioTab("after")}
                    className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                      studioTab === "after"
                        ? "bg-[#5145CD] text-white shadow-xs"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    After (AI Studio)
                  </button>
                </div>
              </div>

              <div
                className={`relative overflow-hidden rounded-xl border transition ${
                  studioTab === "after"
                    ? "border-indigo-200 bg-gradient-to-b from-white to-indigo-50/40"
                    : "border-gray-200 bg-slate-50"
                }`}
              >
                <span
                  className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-xs ${
                    studioTab === "after"
                      ? "bg-[#5145CD] text-white"
                      : "bg-slate-900/80 text-white"
                  }`}
                >
                  {studioTab === "after" ? `AI Enhanced · ${studioStyle}` : "Original Phone Photo"}
                </span>
                <img
                  src={
                    studioTab === "after"
                      ? `/images/Storler%20After%20${studioSample}.png`
                      : `/images/Storler%20Before%20${studioSample}.png`
                  }
                  alt={
                    studioTab === "after"
                      ? `Storler AI Product Studio enhanced result — Sample ${studioSample}`
                      : `Original raw product photo before Storler AI enhancement — Sample ${studioSample}`
                  }
                  className="mx-auto h-64 w-full object-contain p-2 sm:h-72"
                />
              </div>

              {/* Sample 1 & Sample 2 Real Transformation Switcher */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {([1, 2] as const).map((num) => {
                  const active = studioSample === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setStudioSample(num)}
                      className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition cursor-pointer ${
                        active
                          ? "border-[#5145CD] bg-indigo-50/60 ring-1 ring-[#5145CD]/30"
                          : "border-gray-200 bg-white hover:border-indigo-200"
                      }`}
                    >
                      <div className="flex shrink-0 -space-x-2">
                        <img
                          src={`/images/Storler%20Before%20${num}.png`}
                          alt={`Sample ${num} before`}
                          className="h-10 w-10 rounded-lg border border-white object-cover shadow-xs"
                        />
                        <img
                          src={`/images/Storler%20After%20${num}.png`}
                          alt={`Sample ${num} after`}
                          className="h-10 w-10 rounded-lg border border-white object-cover shadow-xs"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#172033]">Sample {num}</p>
                        <p className="truncate text-[10px] text-gray-500">Before → AI Studio</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. DOCUMENT DESIGN STUDIO (CATALOGUES + QUOTATIONS) */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                <Crown size={12} /> ENTERPRISE DESIGN STUDIO
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold text-[#172033]">
                Product Catalogue Designer (15+ Templates &amp; AI)
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-gray-600">
                Build print-ready multi-page PDF product catalogues customized
                with your brand logo, colours, typography, and AI-generated
                layouts—filtered by category, branch, or in-stock items.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  "CLASSIC BUSINESS",
                  "PREMIUM LUXURY",
                  "WHOLESALE LIST",
                  "SUPERMARKET",
                  "PHARMACY",
                  "CUSTOM AI DESIGN",
                ].map((tpl) => (
                  <button
                    key={tpl}
                    type="button"
                    onClick={() => setCatalogueTpl(tpl)}
                    className={`rounded-lg border px-2.5 py-2 text-left text-[11px] font-bold transition ${
                      catalogueTpl === tpl
                        ? "border-[#5145CD] bg-indigo-50 text-[#5145CD]"
                        : "border-gray-200 text-gray-700 hover:border-indigo-200"
                    }`}
                  >
                    {tpl}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs text-gray-500">
                Active template:{" "}
                <strong className="text-[#172033]">{catalogueTpl}</strong> —
                includes branded cover, live pricing, SKU/variant specs, and
                WhatsApp/email PDF sharing.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                <Crown size={12} /> ENTERPRISE DESIGN STUDIO
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold text-[#172033]">
                Quotation Designer &amp; 1-Click Sale Conversion
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-gray-600">
                Issue branded proforma quotations with discounts, VAT/tax,
                validity dates, and custom layouts. Track customer approvals and
                convert accepted quotes into live POS transactions in one click.
              </p>

              <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <div className="flex items-center justify-between font-bold text-[#172033]">
                  <span>QT-2026-000142 · Corporate Proposal</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
                    ACCEPTED
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>B2B Wholesale Restock · 12 SKUs</span>
                  <span className="font-semibold text-[#172033]">Brand PDF Ready</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <span className="text-[11px] text-gray-500">
                    Synced with inventory &amp; QR receipting
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#5145CD]">
                    <ArrowRightCircle size={14} /> 1-Click Convert to Sale
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. AI BUSINESS INTELLIGENCE */}
          <div className="grid items-center gap-6 rounded-2xl bg-[#172033] p-6 text-white lg:grid-cols-2 lg:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold text-indigo-300">
                <Brain size={13} /> STORLER AI BUSINESS INTELLIGENCE
              </span>
              <h3 className="mt-2.5 text-2xl font-extrabold">
                Ask your live business data anything.
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">
                Track true COGS profit margins, cash liquidity, dead stock,
                staff accountability, customer receivables, and multi-branch
                comparisons—paired with an AI Advisor grounded directly in your
                real transactions.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  Executive BI Snapshot
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">
                  Live Record Metrics
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-[10px] text-slate-400">Net Margin</div>
                  <div className="mt-0.5 text-base font-extrabold text-emerald-400">
                    Real COGS
                  </div>
                </div>
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-[10px] text-slate-400">Dead Stock</div>
                  <div className="mt-0.5 text-base font-extrabold text-white">
                    Auto-Flagged
                  </div>
                </div>
                <div className="rounded-lg bg-white/5 p-3">
                  <div className="text-[10px] text-slate-400">Receivables</div>
                  <div className="mt-0.5 text-base font-extrabold text-amber-300">
                    Tracked
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          INDUSTRIES SERVED (SEO & AI Discovery)
         ============================================================ */}
      <section
        id="industries"
        className="scroll-mt-16 border-y border-gray-100 bg-[#F7F7FF] py-12 lg:py-16"
      >
        <div className="container-wide">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              Built For Every Commerce Model
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Tailored workflows for retail, wholesale &amp; multi-branch chains.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="flex items-start gap-3.5 rounded-xl border border-indigo-100/70 bg-white p-4 shadow-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-[#5145CD]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#172033]">
                      {ind.name}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-600">
                      {ind.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          UNIVERSAL PRICING ENGINE SHOWCASE
         ============================================================ */}
      <section
        id="pricing-engine"
        className="scroll-mt-16 border-t border-gray-100 bg-[#F7F7FF] py-14 lg:py-20"
      >
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5145CD]">
              Universal Pricing Engine
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#172033] sm:text-3xl">
              One pricing engine for retail, wholesale, tiers, contracts &amp; bargaining.
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Never force every business into a single fixed price. Configure business-wide defaults,
              override individual products, enforce minimum selling floors, and preserve immutable
              pricing snapshots on every transaction and receipt.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Fixed & Floor-Protected Pricing",
                desc: "Standard retail prices with optional minimum selling prices, cost-floor blocks, and margin protection.",
              },
              {
                title: "Retail, Wholesale & Custom Price Lists",
                desc: "Create unlimited named price lists—Retail, Wholesale, Distributor, Corporate, or VIP—with instant switching.",
              },
              {
                title: "Quantity & Tiered Volume Pricing",
                desc: "Automatically drop unit prices as order quantities cross brackets (e.g. 1–4, 5–9, 10–49, 50+ units).",
              },
              {
                title: "Customer-Specific & Contract Pricing",
                desc: "Assign price lists, group discounts, or date-bound contract agreements that auto-apply on customer selection.",
              },
              {
                title: "Controlled Negotiation & Approvals",
                desc: "Enable or disable bargaining, cap staff discounts by role, and issue single-use manager approval tokens.",
              },
              {
                title: "Variants, Units & Packaging",
                desc: "Price bottles, packs, boxes, cartons, or sizes independently while deducting base inventory atomically.",
              },
              {
                title: "Scheduled Promotions & Stacking",
                desc: "Run time-bound percentage or fixed discounts with deterministic stacking policies (Priority, Best Price, or Stack All).",
              },
              {
                title: "Business Defaults & Product Overrides",
                desc: "Set store/business defaults once and override only the specific products that need custom rules.",
              },
              {
                title: "Centralized Accuracy & Snapshots",
                desc: "Every sale, quotation, and receipt records an immutable pricing snapshot so future price edits never alter history.",
              },
            ].map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md"
              >
                <h3 className="text-sm font-bold text-[#172033]">{cap.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-gray-600">{cap.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-2xl border border-indigo-100 bg-white p-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Built for Real-World Commerce
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#172033]">
                Retail shops · Supermarkets · Wholesalers · Distributors · Pharmacies · Warehouses
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Whether you sell single bottles over the counter, cartons to distributors, or negotiated
                bulk orders to corporate accounts, Storler calculates the exact authoritative price on
                the backend and syncs settings instantly to every mobile POS terminal.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="/#pricing"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#4035B5]"
                >
                  Compare Plan Entitlements
                </a>
                <a
                  href="/docs/Storler-User-Manual.pdf"
                  download="Storler-User-Manual.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-[#5145CD] transition hover:bg-indigo-100"
                >
                  Download the Storler User Manual (PDF)
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/pricing-engine-showcase.png"
                alt="Storler Universal Pricing Engine settings paired with live Mobile POS cart evaluation"
                className="mx-auto w-full max-w-[440px] h-auto rounded-2xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PRICING
         ============================================================ */}
      <section id="pricing" className="scroll-mt-16 bg-white py-12 lg:py-16">
        <div className="container-wide">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              Transparent Pricing
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Start free. Scale without limits.
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Every paid plan includes a 14-day free trial. Upgrade or cancel
              anytime.
            </p>
            <div className="mt-4 inline-flex items-center rounded-full border border-gray-200 bg-gray-50 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setCurrency("NGN")}
                className={`rounded-full px-3.5 py-1 transition cursor-pointer ${
                  currency === "NGN"
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                NGN (₦)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`rounded-full px-3.5 py-1 transition cursor-pointer ${
                  currency === "USD"
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {livePlans.map((p) => (
              <PricingCard
                key={p.code}
                code={p.code}
                name={p.name}
                price={
                  currency === "USD"
                    ? p.priceUSD === 0
                      ? "$0"
                      : `$${Number(p.priceUSD).toLocaleString()}`
                    : p.priceNGN === 0
                    ? "₦0"
                    : `₦${Number(p.priceNGN).toLocaleString()}`
                }
                period={p.interval}
                description={p.description}
                highlighted={Boolean(p.highlighted)}
                features={p.featuresList}
                cta={p.cta}
              />
            ))}
          </div>

          {/* Dynamic Side-by-Side Feature & Limit Comparison Matrix */}
          {rawPlans.length > 0 && (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs overflow-x-auto">
              <h3 className="text-sm font-extrabold text-[#172033] mb-4">
                Compare Plans Side-by-Side
              </h3>
              <table className="w-full min-w-[600px] text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50/80">
                    <th className="py-2.5 px-3 text-left font-bold text-gray-700">Limit / Feature</th>
                    {rawPlans.map((p: any) => (
                      <th key={p.code} className="py-2.5 px-3 text-center font-bold text-[#172033]">
                        {p.name || p.code}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { key: "businesses", label: "Businesses" },
                    { key: "stores", label: "Stores" },
                    { key: "products", label: "Products" },
                    { key: "staff", label: "Staff Members" },
                    { key: "customers", label: "Customers" },
                    { key: "aiEnhancementsPerMonth", label: "AI Product Studio / Month" },
                  ].map((row) => (
                    <tr key={row.key}>
                      <td className="py-2 px-3 font-medium text-gray-700">{row.label}</td>
                      {rawPlans.map((p: any) => {
                        const v = p.limits?.[row.key];
                        return (
                          <td key={p.code} className="py-2 px-3 text-center font-semibold text-gray-800">
                            {v === -1 ? "Unlimited" : v === 0 || v == null ? "—" : v}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {[
                    { key: "warehouseManagement", label: "Warehouse & Stock Release" },
                    { key: "advancedReports", label: "Advanced BI Reports & Exports" },
                    { key: "customPricing", label: "Universal Pricing Engine" },
                    { key: "customProductFields", label: "Custom Product Fields" },
                    { key: "aiProductStudio", label: "AI Product Studio" },
                    { key: "enterpriseDashboard", label: "Enterprise Web Portal" },
                    { key: "productCatalogue", label: "Branded PDF Catalogues" },
                    { key: "quotationManagement", label: "Quotations & Sale Conversion" },
                  ].map((row) => (
                    <tr key={row.key}>
                      <td className="py-2 px-3 font-medium text-gray-700">{row.label}</td>
                      {rawPlans.map((p: any) => (
                        <td key={p.code} className="py-2 px-3 text-center">
                          {p.features?.[row.key] ? (
                            <Check size={15} className="inline text-emerald-600" />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          INSIDE THE STORLER MOBILE APP — REAL SCREENSHOT SHOWCASE
         ============================================================ */}
      <section className="border-t border-gray-100 bg-[#F7F7FF] py-14 lg:py-18">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              Inside the Mobile App
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Built for speed on every shop floor and warehouse.
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Real screens from the Storler Mobile App—from live KPIs and POS checkout to
              Universal Pricing, QR receipts, warehouse release, and Document Design Studio.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/images/showcase-dashboard.png",
                title: "Live Business Dashboard",
                caption: "Track daily sales, monthly revenue, low stock, and switch stores in one tap.",
              },
              {
                src: "/images/showcase-pos.png",
                title: "Mobile POS & Live Cart",
                caption: "Select customers, switch price lists, calculate tax & discounts, and generate Sales QRs.",
              },
              {
                src: "/images/showcase-pricing.png",
                title: "Universal Pricing Engine",
                caption: "Control negotiation limits, discount stacking, rounding, and floor protection with contextual help.",
              },
              {
                src: "/images/showcase-warehouse.png",
                title: "Warehouse Release Queue",
                caption: "Scan payment QRs, track partial releases, and guarantee zero unverified stock exits.",
              },
              {
                src: "/images/showcase-receipt.png",
                title: "4-Stage QR Receipts",
                caption: "Verify every stage with cryptographic QR codes and print on 58mm/80mm Bluetooth printers.",
              },
              {
                src: "/images/showcase-studio.png",
                title: "Document Design Studio",
                caption: "Generate branded PDF quotations and product catalogues right from your phone.",
              },
            ].map((shot) => (
              <div
                key={shot.title}
                className="flex flex-col items-center rounded-2xl border border-indigo-100 bg-white p-5 text-center shadow-xs transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className="w-full max-w-[230px]">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    loading="lazy"
                    className="mx-auto h-auto w-full object-contain"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#172033]">{shot.title}</h3>
                <p className="mt-1 text-xs leading-5 text-gray-600">{shot.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          MOBILE APP DOWNLOAD
         ============================================================ */}
      <section
        id="download"
        className="relative overflow-hidden bg-[#17152F] py-12 lg:py-14"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-[90px]" />

        <div className="container-wide relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-200">
              <Smartphone size={13} />
              STORLER MOBILE APP (ANDROID &amp; iOS)
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Sell, scan QR codes &amp; print receipts from your pocket.
            </h2>
            <p className="mt-2 text-xs leading-6 text-gray-300 sm:text-sm">
              Built for shop floors, cashiers, and warehouse teams—with instant
              Bluetooth 58mm/80mm thermal printing and live sync to the
              Enterprise Web Portal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={APP_DOWNLOADS.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#172033] transition hover:bg-gray-100"
            >
              <Play size={16} fill="currentColor" />
              Google Play
            </a>
            <a
              href={APP_DOWNLOADS.appleStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#172033] transition hover:bg-gray-100"
            >
              <Smartphone size={16} />
              App Store
            </a>
            <a
              href="/docs/Storler-User-Manual.pdf"
              download="Storler-User-Manual.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30"
            >
              Download User Manual (PDF)
            </a>
            <a
              href={APP_DOWNLOADS.apk}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/50 bg-indigo-500/15 px-4 py-2.5 text-xs font-bold text-indigo-200 transition hover:bg-indigo-500/25"
            >
              <Download size={16} />
              Download APK
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ (AEO / Google Rich Results)
         ============================================================ */}
      <section id="faq" className="scroll-mt-16 py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-5">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#172033] sm:text-3xl">
              Everything you need to know about Storler.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item) => (
              <Faq
                key={item.question}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
         ============================================================ */}
      <section className="px-5 pb-12">
        <div className="container-wide relative overflow-hidden rounded-2xl bg-[#5145CD] px-6 py-10 text-center sm:px-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Ready to run your business smarter with Storler?
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-xs leading-6 text-indigo-100 sm:text-sm">
              Launch your POS, QR-verified warehouse workflow, AI Product
              Studio, and Enterprise Document Designer in minutes.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#5145CD] shadow-md transition hover:bg-gray-100"
              >
                Create free account
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function PricingCard({
  code,
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  cta = "Get started",
}: any) {
  return (
    <div
      className={`relative flex flex-col rounded-xl p-5 transition duration-200 ${
        highlighted
          ? "border-2 border-[#5145CD] bg-white shadow-xl shadow-indigo-100/60"
          : "border border-gray-200 bg-white hover:shadow-md"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#5145CD] px-3 py-0.5 text-[10px] font-bold tracking-wide text-white">
          MOST POPULAR
        </div>
      )}

      <h3 className="text-base font-bold text-[#172033]">{name}</h3>

      <div className="mt-3">
        <span className="text-3xl font-extrabold tracking-tight text-[#172033]">
          {price}
        </span>
        <span className="ml-1 text-xs text-gray-500">/ {period}</span>
      </div>

      <p className="mt-2 min-h-[36px] text-xs leading-5 text-gray-500">
        {description}
      </p>

      <div className="my-4 h-px bg-gray-100" />

      <ul className="mb-5 flex-1 space-y-2.5">
        {features.map((feature: string) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-xs text-gray-600"
          >
            <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href={code ? `/signup?plan=${encodeURIComponent(code)}` : "/signup"}
        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
          highlighted
            ? "bg-[#5145CD] text-white shadow-sm shadow-indigo-200 hover:bg-[#4035B5]"
            : "border border-gray-200 bg-white text-[#172033] hover:border-[#5145CD] hover:text-[#5145CD]"
        }`}
      >
        {cta}
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}

function Faq({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-xl border border-gray-200 bg-white px-5 py-4 transition open:border-indigo-200 open:shadow-xs">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#172033]">
        {question}
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[#5145CD] transition group-open:rotate-180">
          <ChevronDown size={16} />
        </span>
      </summary>
      <p className="mt-3 border-t border-gray-100 pt-3 text-xs leading-6 text-gray-600">
        {answer}
      </p>
    </details>
  );
}
