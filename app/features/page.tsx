import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  ScanBarcode,
  Tags,
  Smartphone,
  ShieldCheck,
  Warehouse,
  Boxes,
  Store,
  Users,
  RefreshCw,
  BarChart3,
  FileSpreadsheet,
  Printer,
  FileText,
  Sparkles,
  ArrowRight,
  PlayCircle,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Platform Features — Products, Barcodes, Mobile POS, Warehouse & Exports",
  description:
    "Explore every Storler capability: Smart Product Management, automatic Code 128 barcodes & label printing, Mobile POS, verified payments, warehouse release, multi-store inventory, staff RBAC, reports, AI tools, and PDF/Excel/CSV data exports.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "Storler Features — Every Operation in One Platform",
    description:
      "Products, automatic barcodes, mobile POS, payment verification, warehouse release, multi-store management, reports, and business data exports.",
    url: "/features",
  },
};

const FEATURE_SECTIONS = [
  {
    id: "products",
    icon: Package,
    badge: "All Plans · Pro+ Custom Fields",
    title: "Smart Product Management",
    summary:
      "Create, organize, edit, and search your entire product catalogue with SKUs, categories, optional subcategories, product photos, and automatic barcode identifiers.",
    bullets: [
      "Easy product creation and editing across all subscription tiers",
      "Categories, optional subcategories, SKU tracking, and product photos",
      "Every product automatically receives a unique Code 128 barcode upon creation",
      "Custom product fields and advanced barcode configuration on Pro & Enterprise",
    ],
    screenshot: "/demo-screens/02-products-list.jpg",
    alt: "Storler mobile product management list with search, categories, and SKUs",
  },
  {
    id: "barcodes",
    icon: ScanBarcode,
    badge: "Auto Barcodes All Plans · Advanced Config Pro+",
    title: "Barcode Scanning & Product Label Printing",
    summary:
      "Turn any smartphone camera into a fast barcode scanner for POS checkout, product lookup, and inventory counts — and print crisp product labels individually or in bulk.",
    bullets: [
      "Scan barcodes directly into the Mobile POS cart in continuous mode",
      "Scan products to view details or select items during inventory adjustments",
      "Print single or bulk product labels in 40×30mm, 50×30mm, 50×40mm, 60×40mm, or A4 24-up sheets",
      "Manual product search and manual barcode entry whenever scanning is unavailable",
    ],
    screenshot: "/demo-screens/02b-product-barcode.jpg",
    alt: "Storler product detail screen displaying auto-generated Code 128 barcode and label printing",
  },
  {
    id: "pricing-engine",
    icon: Tags,
    badge: "Pro & Enterprise Configuration",
    title: "Flexible Product Pricing",
    summary:
      "Adapt to how your business actually sells — from fixed retail prices to wholesale price lists, quantity tiers, and manager-approved negotiable pricing.",
    bullets: [
      "Supports fixed, retail, wholesale, negotiable/bargain, and bulk/tiered pricing",
      "Business-level defaults with optional product-specific pricing overrides",
      "Custom price lists and customer-specific agreements",
      "Advanced pricing model configuration is available on Pro and Enterprise plans",
    ],
    screenshot: "/demo-screens/11c-pricing-engine.jpg",
    alt: "Storler Universal Pricing Engine configuration on mobile",
  },
  {
    id: "mobile-pos",
    icon: Smartphone,
    badge: "All Plans",
    title: "Mobile POS",
    summary:
      "Sell from anywhere on the shop floor using a smartphone or tablet — no need to rely solely on a fixed desktop checkout counter.",
    bullets: [
      "Combine camera barcode scanning with fast manual product browsing",
      "Adjust cart quantities with inline steppers, apply authorized discounts, and select price lists",
      "Real-time subtotal, tax, and total calculation",
      "Generate transaction receipts and QR codes directly at checkout",
    ],
    screenshot: "/demo-screens/05-mobile-pos.jpg",
    alt: "Storler Mobile POS checkout screen with cart, quantity controls, and price list selector",
  },
  {
    id: "sales-payments",
    icon: ShieldCheck,
    badge: "All Plans",
    title: "Complete Sales & Payment Verification Workflow",
    summary:
      "Connect sales, cashier payment confirmation, and warehouse release into one traceable workflow so goods are only released after payment is verified.",
    bullets: [
      "Supports Cash, Card, Bank Transfer, Mobile Money, and Credit sale tracking",
      "Clear separation of Pending, Completed, Failed, and Refunded payment states",
      "Sales creates a signed Sales QR; Finance confirms payment before generating Payment QR",
      "Full audit trail linking sale, payment reference, receipts, and staff actor",
    ],
    screenshot: "/demo-screens/06b-process-payment.jpg",
    alt: "Storler payment processing modal with Cash, Card, Transfer, and Mobile Money methods",
  },
  {
    id: "warehouse",
    icon: Warehouse,
    badge: "All Plans (Role-Permitted)",
    title: "Warehouse Management & Product Release",
    summary:
      "Give warehouse teams a clear release queue tied directly to verified payments, supporting both full and partial stock releases.",
    bullets: [
      "Available across all subscription tiers subject to role permissions",
      "Scan Payment QR to validate verified transactions before releasing goods",
      "Supports partial releases with remaining-item tracking for split pickups",
      "Automatic stock deduction and final invoice receipt generation upon release",
    ],
    screenshot: "/demo-screens/07-warehouse-queue.jpg",
    alt: "Storler Warehouse release queue showing paid and partially released transactions",
  },
  {
    id: "inventory",
    icon: Boxes,
    badge: "All Plans",
    title: "Inventory Management & Stock History",
    summary:
      "Keep accurate stock counts across every store with real-time quantities, reserved stock tracking, low-stock alerts, and audited stock adjustments.",
    bullets: [
      "Track available, reserved, low-stock, and out-of-stock quantities per store",
      "Adjust stock with Add, Remove, or Set Exact modes and mandatory audit reasons",
      "Full stock movement history for restocks, damages, returns, and counts",
      "Identify products quickly via search or camera barcode scan",
    ],
    screenshot: "/demo-screens/04c-adjust-stock.jpg",
    alt: "Storler Inventory Adjust Stock screen with Add, Remove, and Set Exact modes",
  },
  {
    id: "multi-store",
    icon: Store,
    badge: "Pro (Up to 3) · Enterprise (Unlimited)",
    title: "Multiple Stores & Business Management",
    summary:
      "Run one shop or a multi-branch network with strict tenant isolation, active store switching, and consolidated oversight.",
    bullets: [
      "Switch active stores from the header or profile with instant data scoping",
      "Keep sales, inventory, and cash registers cleanly isolated per store",
      "Consolidated business-wide metrics for owners and authorized managers",
      "Multi-business switching for entrepreneurs operating multiple companies",
    ],
    screenshot: "/demo-screens/11b-store-switcher.jpg",
    alt: "Storler Switch Store modal listing branches with search and active selection",
  },
  {
    id: "staff-rbac",
    icon: Users,
    badge: "Basic: Up to 3 Staff · Pro: 10 · Enterprise: Unlimited",
    title: "Staff & Role-Based Access Control",
    summary:
      "Assign each team member only the tools they need — from Sales Attendants and Cashiers to Warehouse Staff, Managers, and Store Admins.",
    bullets: [
      "Create and manage staff accounts with granular role-based permissions",
      "UI adapts automatically to each user's role; backend enforces every check",
      "Basic plan allows up to 3 eligible staff members (excluding the owner)",
      "Deactivate or permanently remove staff accounts while preserving audit logs",
    ],
    screenshot: "/demo-screens/09-staff-list.jpg",
    alt: "Storler Staff directory with role filter chips and account status badges",
  },
  {
    id: "realtime-sync",
    icon: RefreshCw,
    badge: "Connected Mobile & Web",
    title: "Real-Time Business Synchronization",
    summary:
      "Authorized mobile and web sessions stay aligned as your team updates products, adjusts inventory, records sales, confirms payments, and manages staff.",
    bullets: [
      "Live Socket.IO event broadcasts for products, inventory, pricing, sales, and payments",
      "Instant refresh across active store sessions when changes occur",
      "Graceful reconnection and manual pull-to-refresh when mobile networks fluctuate",
      "Scoped strictly to your authenticated business and authorized stores",
    ],
    screenshot: "/demo-screens/01-dashboard.jpg",
    alt: "Storler live dashboard snapshot showing synchronized daily sales, transactions, and alerts",
  },
  {
    id: "reports-bi",
    icon: BarChart3,
    badge: "Advanced BI on Pro & Enterprise",
    title: "Business Reports, Expenses & Analytics",
    summary:
      "See how your business is performing without exporting to spreadsheets manually — track revenue, profit & loss, cash flow, expenses, and inventory health.",
    bullets: [
      "Executive overview, sales analytics, profit & loss, cash flow, and payment reports",
      "Expense recording by category with store-level summaries",
      "Inventory valuation, reorder alerts, and branch performance comparisons",
      "AI Business Adviser for automated monthly summaries and plain-English Q&A",
    ],
    screenshot: "/demo-screens/10-bi-reports.jpg",
    alt: "Storler Business Intelligence hub with Executive Overview, AI Adviser, and financial reports",
  },
  {
    id: "data-export",
    icon: FileSpreadsheet,
    badge: "Pro & Enterprise Exclusive",
    title: "Full Business & Store Data Export",
    summary:
      "Export your business records in PDF, Excel (.xlsx), or CSV whenever you need backups, accounting handoffs, or external audits.",
    bullets: [
      "Export in formatted PDF, multi-worksheet Excel (.xlsx), or UTF-8 CSV",
      "Choose Entire Business scope or a single active store",
      "Select from 8 modules: Business, Products, Inventory, Sales, Payments, Customers, Expenses, Staff",
      "Available exclusively on Professional (Pro) and Enterprise plans",
    ],
    screenshot: "/demo-screens/12-data-export.jpg",
    alt: "Storler Business Data Export screen with Excel, PDF, and CSV options and 8 data modules",
  },
  {
    id: "receipts-printing",
    icon: Printer,
    badge: "58mm · 80mm · A4 PDF",
    title: "Receipts & Thermal / PDF Printing",
    summary:
      "Preview, print, and share professional receipts with scannable verification QR codes over Bluetooth thermal printers or standard A4 printers.",
    bullets: [
      "Bluetooth thermal receipt printing in 58mm and 80mm widths (Generic ESC/POS, Datecs, TSC)",
      "A4 PDF receipt export, system print/AirPrint, and PDF or PNG image sharing",
      "Built-in Test Print, Diagnostics, and Auto-Connect settings in the mobile app",
      "Clearly separated from product barcode label printing workflows",
    ],
    screenshot: "/demo-screens/08c-bluetooth-printer.jpg",
    alt: "Storler Bluetooth Thermal Printer configuration modal with 58mm and 80mm paper width selection",
  },
  {
    id: "quotations",
    icon: FileText,
    badge: "Enterprise Plan",
    title: "Quotations, Catalogues & Invoices",
    summary:
      "Prepare branded quotations and product catalogues, share them as PDFs, and convert accepted quotations directly into sales transactions.",
    bullets: [
      "Create versioned quotations with custom terms, delivery fees, and bank payment details",
      "Generate branded PDF product catalogues filtered by category or stock status",
      "Convert accepted quotations to official Storler sales transactions in one click",
      "Final invoice generation tied to completed warehouse release records",
    ],
    screenshot: "/demo-screens/14-quotations.jpg",
    alt: "Storler Quotations screen with PDF export, Share, and Convert to Sale actions",
  },
  {
    id: "ai-tools",
    icon: Sparkles,
    badge: "Pro (AI Studio) · Enterprise (Full AI Suite)",
    title: "AI-Powered Business Tools",
    summary:
      "Practical AI tools built directly into your daily operations — enhance product photos, design branded documents, and ask questions about your business numbers.",
    bullets: [
      "AI Product Studio: transform phone photos into 12 studio styles while preserving real product labels",
      "AI Document Design Studio: customize branded Catalogue and Quotation templates with AI assistance",
      "AI Business Adviser: automated monthly executive insights and natural-language Q&A",
      "All AI outputs operate within strict business data isolation",
    ],
    screenshot: "/demo-screens/16-document-studio.jpg",
    alt: "Storler AI Document Design Studio for branded catalogues and quotations",
  },
];

export default function FeaturesPage() {
  return (
    <main className="bg-[#F8F9FC] pt-24 pb-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#5145CD]">
            Your Business. Every Operation. One Platform.
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            Every tool your business needs — connected end to end
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            From product creation and automatic barcodes to Mobile POS, verified payments, warehouse release,
            multi-store inventory, staff permissions, reports, and PDF/Excel/CSV data exports.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#4035B5]"
            >
              Get Started Free <ArrowRight size={14} />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-800 hover:border-[#5145CD] hover:text-[#5145CD]"
            >
              <PlayCircle size={15} /> Try Interactive Demo
            </Link>
            <Link
              href="/manual"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-800 hover:border-[#5145CD] hover:text-[#5145CD]"
            >
              <BookOpen size={15} /> Read User Manual
            </Link>
          </div>
        </div>

        {/* Quick Jump Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FEATURE_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD]"
            >
              {s.title}
            </a>
          ))}
        </div>

        {/* Feature Alternating Rows */}
        <div className="mt-14 space-y-10">
          {FEATURE_SECTIONS.map((sec, idx) => {
            const Icon = sec.icon;
            const reversed = idx % 2 === 1;
            return (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10"
              >
                <div
                  className={`grid items-center gap-8 lg:grid-cols-12 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD]">
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                        {sec.badge}
                      </span>
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                      {sec.title}
                    </h2>
                    <p className="text-sm leading-6 text-gray-600">{sec.summary}</p>

                    <ul className="space-y-2.5 pt-1">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-xs leading-5 text-gray-700 sm:text-sm">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-full max-w-[260px] rounded-[2rem] border-[6px] border-gray-900 bg-gray-900 p-1.5 shadow-xl">
                      <img
                        src={sec.screenshot}
                        alt={sec.alt}
                        loading="lazy"
                        className="w-full rounded-[1.5rem] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-[#17152F] px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-black sm:text-3xl">
            Ready to bring every business operation onto one platform?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300">
            Start free today, explore the interactive mobile app tour, or compare subscription plans for your team.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-6 py-3 text-xs font-bold text-white hover:bg-indigo-500"
            >
              Create Your Account <ArrowRight size={14} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/20"
            >
              Explore Pricing
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
