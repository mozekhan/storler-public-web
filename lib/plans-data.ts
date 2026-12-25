// Canonical Storler plan definitions aligned 1:1 with storler-server/src/config/planDefaults.js

export interface PlanDefinition {
  code: "FREE" | "BASIC" | "PRO" | "ENTERPRISE";
  name: string;
  shortName: string;
  description: string;
  priceNGN: number;
  priceUSD: number;
  pricePrefix?: string;
  interval: "MONTHLY";
  trialDays: number;
  popular?: boolean;
  cta: string;
  ctaHref: string;
  limits: {
    businesses: number;
    stores: number;
    products: number;
    categories: number;
    staff: number;
    warehouses: number;
    customers: number;
    transactionDays: number;
    aiEnhancementsPerMonth: number;
    cataloguesPerMonth: number;
    quotationsPerMonth: number;
    documentStorageMB: number;
  };
  features: {
    basicProductCrud: boolean;
    autoBarcodeGeneration: boolean;
    warehouseReleaseWorkflow: boolean;
    warehouseManagement: boolean;
    multiStore: boolean;
    advancedReports: boolean;
    customProductFields: boolean;
    customPricing: boolean;
    barcodeConfiguration: boolean;
    dataExport: boolean;
    aiProductStudio: boolean;
    enterpriseDashboard: boolean;
    productCatalogue: boolean;
    cataloguePdfExport: boolean;
    quotationManagement: boolean;
    quotationPdfExport: boolean;
    customDocumentTemplates: boolean;
    apiAccess: boolean;
  };
  highlights: string[];
}

export const CANONICAL_PLANS: PlanDefinition[] = [
  {
    code: "FREE",
    name: "Free",
    shortName: "Free",
    description: "For individual shop owners and startups getting organized.",
    priceNGN: 0,
    priceUSD: 0,
    interval: "MONTHLY",
    trialDays: 0,
    cta: "Start free",
    ctaHref: "/signup",
    limits: {
      businesses: 1,
      stores: 1,
      products: 30,
      categories: 5,
      staff: 1,
      warehouses: 0,
      customers: 30,
      transactionDays: 30,
      aiEnhancementsPerMonth: 0,
      cataloguesPerMonth: 0,
      quotationsPerMonth: 0,
      documentStorageMB: 0,
    },
    features: {
      basicProductCrud: true,
      autoBarcodeGeneration: true,
      warehouseReleaseWorkflow: true,
      warehouseManagement: false,
      multiStore: false,
      advancedReports: false,
      customProductFields: false,
      customPricing: false,
      barcodeConfiguration: false,
      dataExport: false,
      aiProductStudio: false,
      enterpriseDashboard: false,
      productCatalogue: false,
      cataloguePdfExport: false,
      quotationManagement: false,
      quotationPdfExport: false,
      customDocumentTemplates: false,
      apiAccess: false,
    },
    highlights: [
      "1 store, up to 30 products & 5 categories",
      "1 eligible staff member (excluding owner)",
      "Basic product creation & editing",
      "Automatic barcode generation on every product",
      "Mobile POS, receipts (58mm/80mm/A4) & warehouse release",
      "30-day transaction history",
    ],
  },
  {
    code: "BASIC",
    name: "Basic — Business",
    shortName: "Basic",
    description: "For growing retail shops and small teams.",
    priceNGN: 3500,
    priceUSD: 5,
    interval: "MONTHLY",
    trialDays: 14,
    cta: "Start 14-day trial",
    ctaHref: "/signup?plan=BASIC",
    limits: {
      businesses: 1,
      stores: 1,
      products: 500,
      categories: -1,
      staff: 3,
      warehouses: 1,
      customers: -1,
      transactionDays: -1,
      aiEnhancementsPerMonth: 0,
      cataloguesPerMonth: 0,
      quotationsPerMonth: 0,
      documentStorageMB: 0,
    },
    features: {
      basicProductCrud: true,
      autoBarcodeGeneration: true,
      warehouseReleaseWorkflow: true,
      warehouseManagement: false,
      multiStore: false,
      advancedReports: false,
      customProductFields: false,
      customPricing: false,
      barcodeConfiguration: false,
      dataExport: false,
      aiProductStudio: false,
      enterpriseDashboard: false,
      productCatalogue: false,
      cataloguePdfExport: false,
      quotationManagement: false,
      quotationPdfExport: false,
      customDocumentTemplates: false,
      apiAccess: false,
    },
    highlights: [
      "1 store, up to 500 products & unlimited categories",
      "Up to 3 eligible staff members (excluding owner)",
      "Basic product creation & editing + automatic barcodes",
      "Unlimited customers & full transaction history",
      "Warehouse release workflow & 1 warehouse location",
      "Mobile POS, barcode scanning & thermal/PDF receipts",
    ],
  },
  {
    code: "PRO",
    name: "Professional — Business Plus",
    shortName: "Professional",
    description: "For multi-branch businesses, wholesalers, and growing teams.",
    priceNGN: 8500,
    priceUSD: 12,
    interval: "MONTHLY",
    trialDays: 14,
    popular: true,
    cta: "Start 14-day trial",
    ctaHref: "/signup?plan=PRO",
    limits: {
      businesses: 1,
      stores: 3,
      products: -1,
      categories: -1,
      staff: 10,
      warehouses: 3,
      customers: -1,
      transactionDays: -1,
      aiEnhancementsPerMonth: 50,
      cataloguesPerMonth: 0,
      quotationsPerMonth: 0,
      documentStorageMB: 500,
    },
    features: {
      basicProductCrud: true,
      autoBarcodeGeneration: true,
      warehouseReleaseWorkflow: true,
      warehouseManagement: true,
      multiStore: true,
      advancedReports: true,
      customProductFields: true,
      customPricing: true,
      barcodeConfiguration: true,
      dataExport: true,
      aiProductStudio: true,
      enterpriseDashboard: false,
      productCatalogue: false,
      cataloguePdfExport: false,
      quotationManagement: false,
      quotationPdfExport: false,
      customDocumentTemplates: false,
      apiAccess: false,
    },
    highlights: [
      "Up to 3 stores, 3 warehouses & 10 eligible staff",
      "Unlimited products, categories & customers",
      "Full Business Data Export (PDF, Excel .xlsx, CSV)",
      "Advanced Barcode Configuration & batch label printing",
      "Universal Pricing Engine (retail, wholesale, tiered, bargain)",
      "Advanced Business Reports, BI & 50 AI Studio photos/mo",
    ],
  },
  {
    code: "ENTERPRISE",
    name: "Enterprise — Business Enterprise",
    shortName: "Enterprise",
    description: "For multi-branch chains, distributors, and large organizations.",
    priceNGN: 20000,
    priceUSD: 30,
    pricePrefix: "From ",
    interval: "MONTHLY",
    trialDays: 14,
    cta: "Start Enterprise trial",
    ctaHref: "/signup?plan=ENTERPRISE",
    limits: {
      businesses: -1,
      stores: -1,
      products: -1,
      categories: -1,
      staff: -1,
      warehouses: -1,
      customers: -1,
      transactionDays: -1,
      aiEnhancementsPerMonth: 500,
      cataloguesPerMonth: -1,
      quotationsPerMonth: -1,
      documentStorageMB: 5000,
    },
    features: {
      basicProductCrud: true,
      autoBarcodeGeneration: true,
      warehouseReleaseWorkflow: true,
      warehouseManagement: true,
      multiStore: true,
      advancedReports: true,
      customProductFields: true,
      customPricing: true,
      barcodeConfiguration: true,
      dataExport: true,
      aiProductStudio: true,
      enterpriseDashboard: true,
      productCatalogue: true,
      cataloguePdfExport: true,
      quotationManagement: true,
      quotationPdfExport: true,
      customDocumentTemplates: true,
      apiAccess: true,
    },
    highlights: [
      "Unlimited stores, products, warehouses & staff",
      "Dedicated Enterprise Web Portal & multi-business oversight",
      "Branded Product Catalogues & Quotation Management (PDF)",
      "Custom Document Templates & AI Document Design Studio",
      "500 AI Product Studio enhancements/mo & 5 GB storage",
      "Full Business Data Export (PDF, Excel, CSV) & API access",
    ],
  },
];

export interface ComparisonRow {
  category: string;
  label: string;
  hint?: string;
  values: {
    FREE: string | boolean;
    BASIC: string | boolean;
    PRO: string | boolean;
    ENTERPRISE: string | boolean;
  };
}

export const PLAN_COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: "Core Limits",
    label: "Stores / Branches",
    values: { FREE: "1 store", BASIC: "1 store", PRO: "Up to 3", ENTERPRISE: "Unlimited" },
  },
  {
    category: "Core Limits",
    label: "Products",
    values: { FREE: "30", BASIC: "500", PRO: "Unlimited", ENTERPRISE: "Unlimited" },
  },
  {
    category: "Core Limits",
    label: "Eligible Staff Members",
    hint: "Business owner is excluded from staff quota",
    values: { FREE: "1 staff", BASIC: "Up to 3 staff", PRO: "Up to 10 staff", ENTERPRISE: "Unlimited" },
  },
  {
    category: "Core Limits",
    label: "Categories & Customers",
    values: { FREE: "5 cats / 30 cust", BASIC: "Unlimited", PRO: "Unlimited", ENTERPRISE: "Unlimited" },
  },
  {
    category: "Core Limits",
    label: "Transaction History",
    values: { FREE: "30 days", BASIC: "Unlimited", PRO: "Unlimited", ENTERPRISE: "Unlimited" },
  },
  {
    category: "Products & Barcodes",
    label: "Basic Product Creation & Editing",
    values: { FREE: true, BASIC: true, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Products & Barcodes",
    label: "Automatic Barcode Generation (Code 128)",
    values: { FREE: true, BASIC: true, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Products & Barcodes",
    label: "Advanced Barcode Configuration & Selection",
    hint: "Available on Pro & Enterprise",
    values: { FREE: false, BASIC: false, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Products & Barcodes",
    label: "Custom Product Fields",
    values: { FREE: false, BASIC: false, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Pricing & Sales",
    label: "Mobile POS, Cart & Receipts (58mm/80mm/A4)",
    values: { FREE: true, BASIC: true, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Pricing & Sales",
    label: "Warehouse Release Workflow",
    hint: "Available across all plans subject to role permissions",
    values: { FREE: true, BASIC: true, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Pricing & Sales",
    label: "Advanced Pricing Model Configuration",
    hint: "Retail, wholesale, tiered, bargain & price lists (Pro & Enterprise)",
    values: { FREE: false, BASIC: false, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Reports & Data Export",
    label: "Full Business & Store Data Export (PDF, Excel, CSV)",
    hint: "Pro & Enterprise exclusive",
    values: { FREE: false, BASIC: false, PRO: true, ENTERPRISE: true },
  },
  {
    category: "Reports & Data Export",
    label: "Advanced Business Reports & BI",
    values: { FREE: false, BASIC: false, PRO: true, ENTERPRISE: true },
  },
  {
    category: "AI & Enterprise",
    label: "AI Product Studio",
    values: { FREE: false, BASIC: false, PRO: "50 photos/mo", ENTERPRISE: "500 photos/mo" },
  },
  {
    category: "AI & Enterprise",
    label: "Enterprise Web Portal",
    values: { FREE: false, BASIC: false, PRO: false, ENTERPRISE: true },
  },
  {
    category: "AI & Enterprise",
    label: "Product Catalogues & Quotations (PDF)",
    values: { FREE: false, BASIC: false, PRO: false, ENTERPRISE: true },
  },
  {
    category: "AI & Enterprise",
    label: "Custom Document Templates & AI Designer",
    values: { FREE: false, BASIC: false, PRO: false, ENTERPRISE: true },
  },
  {
    category: "AI & Enterprise",
    label: "API Access",
    values: { FREE: false, BASIC: false, PRO: false, ENTERPRISE: true },
  },
];

export function formatPlanPrice(plan: PlanDefinition, currency: "NGN" | "USD") {
  const amount = currency === "NGN" ? plan.priceNGN : plan.priceUSD;
  if (amount === 0) return currency === "NGN" ? "₦0" : "$0";
  const prefix = plan.pricePrefix || "";
  return currency === "NGN"
    ? `${prefix}₦${amount.toLocaleString("en-NG")}`
    : `${prefix}$${amount.toLocaleString("en-US")}`;
}
