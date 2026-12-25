export interface DemoHotspot {
  id: string;
  x: number; // percentage 0..100 from left
  y: number; // percentage 0..100 from top
  label: string;
  description: string;
}

export interface DemoScreen {
  title: string;
  image: string;
  alt: string;
  caption: string;
  hotspots: DemoHotspot[];
}

export interface DemoChapter {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  badge: string;
  summary: string;
  highlights: string[];
  screens: DemoScreen[];
}

export const DEMO_CHAPTERS: DemoChapter[] = [
  {
    id: "dashboard",
    number: 1,
    title: "Dashboard Overview",
    shortTitle: "Dashboard",
    badge: "All Plans",
    summary:
      "Start every business day with an instant snapshot of your active store — daily sales, transaction count, monthly revenue, low-stock alerts, and one-tap quick actions tailored to your role.",
    highlights: [
      "Active store selector right in the top bar keeps every metric scoped to the chosen branch.",
      "Business Snapshot cards track Today's Sales, Transactions, Month Revenue, and Low Stock.",
      "Role-aware Quick Actions open Products, Transactions, Receipts, Inventory, Expenses, Reports, Staff, and Stores.",
    ],
    screens: [
      {
        title: "Home Dashboard & Business Snapshot",
        image: "/demo-screens/01-dashboard.jpg",
        alt: "Storler mobile app Home Dashboard showing Business Snapshot KPIs and Quick Actions",
        caption: "Live overview of your active store with instant access to daily operations.",
        hotspots: [
          {
            id: "store-pill",
            x: 50,
            y: 6,
            label: "Active Store Selector",
            description: "Tap to switch between authorized branches. Dashboard KPIs, inventory, and sales automatically scope to the selected store.",
          },
          {
            id: "kpi-cards",
            x: 50,
            y: 48,
            label: "Business Snapshot Cards",
            description: "Monitor Today's Sales, Transactions, Monthly Revenue, and Low Stock counts at a glance.",
          },
          {
            id: "quick-actions",
            x: 50,
            y: 79,
            label: "Quick Actions Grid",
            description: "One-tap shortcuts to the modules permitted for your staff role — unauthorized modules stay cleanly hidden.",
          },
        ],
      },
      {
        title: "Full Quick Actions Grid",
        image: "/demo-screens/01b-quick-actions.jpg",
        alt: "Storler mobile app Quick Actions grid for Products, Transactions, Receipts, Inventory, Expenses, Reports, Staff, Stores",
        caption: "Every core business module is reachable in a single tap from the home screen.",
        hotspots: [
          {
            id: "qa-grid",
            x: 50,
            y: 55,
            label: "Role-Filtered Shortcuts",
            description: "Owners and admins see full controls; cashiers, sales attendants, and warehouse staff see only their permitted workflows.",
          },
        ],
      },
    ],
  },
  {
    id: "products",
    number: 2,
    title: "Product Creation & Automatic Barcodes",
    shortTitle: "Products & Barcodes",
    badge: "Auto Barcodes All Plans · Advanced Config Pro+",
    summary:
      "Every product created in Storler automatically receives a unique Code 128 barcode identifier. Manage SKUs, categories, optional subcategories, pricing, and print single or batch barcode labels.",
    highlights: [
      "Create and edit products with SKU, category, optional subcategory, unit price, and product photo.",
      "Unique Code 128 barcodes are generated automatically for every product on all plans.",
      "Print single labels or batch-print labels in 40×30mm, 50×30mm, 50×40mm, 60×40mm, or A4 24-up sheets.",
    ],
    screens: [
      {
        title: "Product Catalogue List",
        image: "/demo-screens/02-products-list.jpg",
        alt: "Storler mobile Products screen with search, category filter chips, and stock quantities",
        caption: "Search by product name, SKU, or barcode, filter by category, or tap the scan icon.",
        hotspots: [
          {
            id: "prod-search",
            x: 45,
            y: 14,
            label: "Search & Barcode Lookup",
            description: "Type a product name or SKU, or tap the barcode button to scan a physical label.",
          },
          {
            id: "prod-add",
            x: 88,
            y: 7,
            label: "Add New Product",
            description: "Create a new product record — Storler automatically generates its unique barcode upon saving.",
          },
        ],
      },
      {
        title: "Product Detail & Auto-Generated Barcode",
        image: "/demo-screens/02b-product-barcode.jpg",
        alt: "Storler Product Detail displaying Code 128 barcode preview, Print Label, and Pricing",
        caption: "Each product stores its unique Code 128 barcode ready for immediate scanning and label printing.",
        hotspots: [
          {
            id: "barcode-card",
            x: 50,
            y: 48,
            label: "Automatic Code 128 Barcode",
            description: "Generated automatically when the product is created. Tap Print Label to print on thermal or A4 paper.",
          },
          {
            id: "pricing-card",
            x: 50,
            y: 77,
            label: "Product Pricing Summary",
            description: "Shows retail price, cost price, and tax rate (with Pro+ Universal Pricing overrides).",
          },
        ],
      },
      {
        title: "Bulk Barcode Label Printing",
        image: "/demo-screens/02c-bulk-barcodes.jpg",
        alt: "Storler Bulk Barcode Labels screen with label sizes, Code 128/QR toggle, and PDF export",
        caption: "Select multiple products, pick label quantities and dimensions, and export or print in one batch.",
        hotspots: [
          {
            id: "label-sizes",
            x: 50,
            y: 26,
            label: "Thermal & A4 Sheet Sizes",
            description: "Choose 40×30mm, 50×30mm, 50×40mm, 60×40mm, or A4 Sheet (24 labels per page).",
          },
          {
            id: "bulk-print",
            x: 72,
            y: 92,
            label: "Export PDF or Print",
            description: "Generate a clean print-ready PDF sheet or print directly from your device.",
          },
        ],
      },
    ],
  },
  {
    id: "scanning",
    number: 3,
    title: "Product Browsing & Barcode Scanning",
    shortTitle: "Barcode Scanner",
    badge: "All Plans",
    summary:
      "Use your phone's camera to scan physical product barcodes to add items straight into a POS cart, open full product details, or select items during inventory counts — with manual entry always available.",
    highlights: [
      "Supports Code 128, EAN-13, EAN-8, UPC-A, UPC-E, Code 39, and QR codes.",
      "Continuous POS mode lets cashiers scan multiple items in a row without closing the camera.",
      "Built-in flashlight toggle, camera switch, and manual barcode entry fallback.",
    ],
    screens: [
      {
        title: "Live Product Barcode Scanner",
        image: "/demo-screens/03-barcode-scanner.jpg",
        alt: "Storler mobile barcode scanner camera modal with centered scan frame and Flash/Manual controls",
        caption: "Point your camera at any product label or switch to Manual entry if a label is damaged.",
        hotspots: [
          {
            id: "scan-frame",
            x: 50,
            y: 48,
            label: "Centered Scan Viewfinder",
            description: "Align any product barcode inside the green frame for instant lookup and haptic confirmation.",
          },
          {
            id: "scan-controls",
            x: 50,
            y: 92,
            label: "Flash & Manual Entry",
            description: "Toggle flashlight in dim storerooms or tap Manual to type/paste a barcode directly.",
          },
        ],
      },
    ],
  },
  {
    id: "inventory",
    number: 4,
    title: "Inventory & Stock Adjustments",
    shortTitle: "Inventory",
    badge: "All Plans",
    summary:
      "Track available, reserved, low-stock, and out-of-stock quantities for your active store and record every stock change with clear audit reasons.",
    highlights: [
      "Instant overview of Total Items, Low Stock, and Out of Stock counts for the active store.",
      "Three adjustment modes: + Add Stock, − Remove Stock, and = Set Exact.",
      "Mandatory audit reasons (Restock, Stock Count Correction, Damaged Goods, Expired, Customer Return).",
    ],
    screens: [
      {
        title: "Store Inventory Overview",
        image: "/demo-screens/04-inventory-list.jpg",
        alt: "Storler Inventory list showing total, low stock, out of stock counters and product stock levels",
        caption: "Filter by All, Low stock, or Out of stock and tap any item to inspect or adjust.",
        hotspots: [
          {
            id: "inv-summary",
            x: 50,
            y: 16,
            label: "Live Stock Health Counters",
            description: "Highlights total items, low-stock items below reorder level, and out-of-stock SKUs.",
          },
        ],
      },
      {
        title: "Product Stock Detail",
        image: "/demo-screens/04b-inventory-detail.jpg",
        alt: "Storler Inventory Product Detail showing Current, Reserved, Available stock and Adjust Stock button",
        caption: "Inspect current, reserved, and available quantities alongside warehouse aisle/shelf locations.",
        hotspots: [
          {
            id: "stock-split",
            x: 50,
            y: 35,
            label: "Current vs Reserved vs Available",
            description: "Separates sellable stock from quantities reserved for pending warehouse releases.",
          },
        ],
      },
      {
        title: "Adjust Stock with Audit Reason",
        image: "/demo-screens/04c-adjust-stock.jpg",
        alt: "Storler Adjust Stock screen with Add, Remove, Set Exact modes and reason presets",
        caption: "Add, remove, or set exact stock counts with a required reason saved to the movement log.",
        hotspots: [
          {
            id: "adj-mode",
            x: 50,
            y: 28,
            label: "Three Adjustment Modes",
            description: "Choose + Add Stock for restocks, − Remove Stock for write-offs, or = Set Exact after physical counts.",
          },
          {
            id: "adj-reason",
            x: 50,
            y: 66,
            label: "Audit Reason Presets",
            description: "Quickly select a standard reason or type custom notes so every stock movement is accountable.",
          },
        ],
      },
    ],
  },
  {
    id: "pos",
    number: 5,
    title: "Mobile POS & Sales Cart",
    shortTitle: "Mobile POS",
    badge: "All Plans",
    summary:
      "Turn any smartphone or tablet into a fast Mobile POS counter. Add products by barcode scan or search, adjust quantities, choose a customer or price list, and generate a signed Sales QR.",
    highlights: [
      "Combine camera barcode scanning with manual product search in the same checkout.",
      "Inline quantity steppers and automatic subtotal, tax, and discount calculation.",
      "Assign customers and switch price lists (Pro+) right from the checkout screen.",
    ],
    screens: [
      {
        title: "New Sale & Cart Checkout",
        image: "/demo-screens/05-mobile-pos.jpg",
        alt: "Storler Mobile POS New Sale screen with Customer selector, Price List, cart stepper, and Create Sale CTA",
        caption: "Review cart items, adjust quantities, and tap Create Sale & Generate QR.",
        hotspots: [
          {
            id: "pos-add",
            x: 78,
            y: 12,
            label: "Scan or Add Items",
            description: "Tap the barcode icon to scan products into the cart or tap + Add Items to browse manually.",
          },
          {
            id: "pos-selectors",
            x: 50,
            y: 25,
            label: "Customer & Price List",
            description: "Link a customer record or apply a configured price list such as Retail or Wholesale.",
          },
          {
            id: "pos-cta",
            x: 50,
            y: 86,
            label: "Create Sale & Generate QR",
            description: "Creates the official transaction and issues a signed Sales QR for payment verification.",
          },
        ],
      },
    ],
  },
  {
    id: "payments",
    number: 6,
    title: "Payment Processing & Verification",
    shortTitle: "Payments",
    badge: "All Plans",
    summary:
      "Separate sales creation from payment confirmation. Cashiers review pending sales, record Cash, Card, Bank Transfer, or Mobile Money payments, and verify completed status before goods are released.",
    highlights: [
      "Pending Payments queue lists every sale awaiting cashier confirmation.",
      "Supports Cash, Card, Bank Transfer, Mobile Money, and Credit sale tracking.",
      "Clearly distinguishes Pending, Completed, Failed, and Refunded payment states.",
    ],
    screens: [
      {
        title: "Finance & Cashier Queue",
        image: "/demo-screens/06-finance-pending.jpg",
        alt: "Storler Finance & Cashier screen showing pending sales awaiting payment",
        caption: "Cashiers can scan a customer's Sales QR or select a pending sale directly from the queue.",
        hotspots: [
          {
            id: "fin-pending",
            x: 50,
            y: 52,
            label: "Pending Payments List",
            description: "Displays all unpaid sales for the active store so cashiers can confirm payment quickly.",
          },
        ],
      },
      {
        title: "Process & Confirm Payment",
        image: "/demo-screens/06b-process-payment.jpg",
        alt: "Storler Process Payment modal with Cash, Card, Transfer, Mobile Money options",
        caption: "Select the verified payment method, enter reference details if applicable, and confirm.",
        hotspots: [
          {
            id: "pay-methods",
            x: 50,
            y: 44,
            label: "Payment Methods",
            description: "Record Cash, Card, Bank Transfer, or Mobile Money with automatic change calculation.",
          },
        ],
      },
      {
        title: "Verified Payment Record",
        image: "/demo-screens/06d-payment-detail.jpg",
        alt: "Storler Payment Details screen showing Completed badge, method, reference, and linked receipts",
        caption: "Every confirmed payment produces an auditable record linked directly to its transaction and receipts.",
        hotspots: [
          {
            id: "pay-status",
            x: 50,
            y: 16,
            label: "Verified Completed Status",
            description: "Only verified Completed payments unlock the Warehouse Release step.",
          },
        ],
      },
    ],
  },
  {
    id: "warehouse",
    number: 7,
    title: "Warehouse Release Workflow",
    shortTitle: "Warehouse",
    badge: "All Plans (Role-Permitted)",
    summary:
      "Connect sales and confirmed payments directly to warehouse dispatch. Warehouse staff scan the Payment QR, verify items, perform full or partial releases, and automatically update inventory.",
    highlights: [
      "Warehouse release workflow is available on all plans subject to role permissions.",
      "Supports both full release and partial release with remaining-quantity tracking.",
      "Tracks all 4 transaction milestones: Sales QR → Payment Received → Stock Released → Final Invoice.",
    ],
    screens: [
      {
        title: "Warehouse Release Queue",
        image: "/demo-screens/07-warehouse-queue.jpg",
        alt: "Storler Warehouse screen showing Release Queue with Paid and Partial release badges",
        caption: "Only paid transactions appear ready for release — preventing unverified stock exits.",
        hotspots: [
          {
            id: "wh-scan",
            x: 30,
            y: 38,
            label: "Scan Payment QR",
            description: "Scan the customer's verified Payment QR to pull up exact items authorized for release.",
          },
          {
            id: "wh-queue",
            x: 50,
            y: 66,
            label: "Full & Partial Release Queue",
            description: "Shows Paid orders ready for dispatch and Partial releases with remaining items still owed.",
          },
        ],
      },
      {
        title: "Confirm Stock Release",
        image: "/demo-screens/07b-warehouse-release.jpg",
        alt: "Storler Release Stock confirmation modal listing items and quantities to release",
        caption: "Verify exact quantities per item and tap Confirm Release to deduct inventory.",
        hotspots: [
          {
            id: "wh-confirm",
            x: 72,
            y: 86,
            label: "Confirm Release",
            description: "Updates store inventory and advances the transaction toward Final Invoice.",
          },
        ],
      },
      {
        title: "4-Step Transaction Timeline",
        image: "/demo-screens/07c-transaction-flow.jpg",
        alt: "Storler Transaction detail showing completed 4-step workflow timeline",
        caption: "Complete timestamped audit trail from Sales QR to Payment, Stock Release, and Final Invoice.",
        hotspots: [
          {
            id: "txn-timeline",
            x: 50,
            y: 42,
            label: "End-to-End Traceability",
            description: "Every stage records who performed the action and when, eliminating stock leakage.",
          },
        ],
      },
    ],
  },
  {
    id: "receipts",
    number: 8,
    title: "Receipt Preview & Printer Setup",
    shortTitle: "Receipts & Print",
    badge: "58mm · 80mm · A4 PDF",
    summary:
      "Preview receipts with scannable verification QR codes, connect 58mm or 80mm Bluetooth thermal printers, print A4 PDFs, or share receipts as PDF or PNG images.",
    highlights: [
      "Supports Bluetooth Classic (SPP) and BLE thermal printers (Generic ESC/POS, Datecs, TSC).",
      "Switch between 58mm and 80mm thermal paper widths, or export A4 PDF receipts.",
      "Built-in Auto-Connect, Test Print, Diagnostics, and PDF/PNG Share sheet.",
    ],
    screens: [
      {
        title: "Receipt Preview & Print Actions",
        image: "/demo-screens/08b-receipt-preview.jpg",
        alt: "Storler Receipt Preview with Print via Bluetooth, System Print, PDF, and Share buttons",
        caption: "Inspect totals and verification QR before printing to Bluetooth, System Print, or sharing.",
        hotspots: [
          {
            id: "rec-bt",
            x: 50,
            y: 78,
            label: "One-Tap Bluetooth Print",
            description: "Prints directly to your paired 58mm or 80mm thermal printer with native QR code.",
          },
          {
            id: "rec-share",
            x: 50,
            y: 91,
            label: "PDF & Image Share",
            description: "Export as A4/thermal PDF or share a crisp PNG image via WhatsApp or email.",
          },
        ],
      },
      {
        title: "Bluetooth Thermal Printer Setup",
        image: "/demo-screens/08c-bluetooth-printer.jpg",
        alt: "Storler Bluetooth Thermal Printer configuration modal with 58mm/80mm selection and Test Print",
        caption: "Pair printers, choose 58mm or 80mm width, enable Auto-Connect, and run Test Print or Diagnostics.",
        hotspots: [
          {
            id: "bt-width",
            x: 75,
            y: 44,
            label: "58mm / 80mm Paper Width",
            description: "Automatically adjusts line width and column alignment for your thermal paper roll.",
          },
          {
            id: "bt-diag",
            x: 50,
            y: 80,
            label: "Test Print & Diagnostics",
            description: "Verify printer alignment and Bluetooth stability before serving customers.",
          },
        ],
      },
    ],
  },
  {
    id: "staff",
    number: 9,
    title: "Staff & Role Management",
    shortTitle: "Staff & Roles",
    badge: "Basic: Up to 3 Staff · Pro: 10 · Enterprise: Unlimited",
    summary:
      "Add staff members, assign department-specific roles (Sales, Finance, Warehouse, Admin), monitor 30-day activity, and deactivate or remove accounts when team members leave.",
    highlights: [
      "Basic plan supports up to 3 eligible staff members (business owner excluded from quota).",
      "Granular roles keep cashiers, sales attendants, and warehouse staff focused on their duties.",
      "View 30-day transaction, action, and login activity per staff member.",
    ],
    screens: [
      {
        title: "Staff Directory & Role Filters",
        image: "/demo-screens/09-staff-list.jpg",
        alt: "Storler Staff directory with role filter chips and active status indicators",
        caption: "Filter your team by role, search by name or email, and add new staff within your plan allowance.",
        hotspots: [
          {
            id: "staff-roles",
            x: 50,
            y: 22,
            label: "Role Filter Chips",
            description: "Quickly filter by Business Owner, Admin, Sales, Finance, or Warehouse roles.",
          },
        ],
      },
      {
        title: "Staff Profile & Activity",
        image: "/demo-screens/09b-staff-detail.jpg",
        alt: "Storler Staff Member detail showing role, store assignment, and 30-day activity summary",
        caption: "Review assigned stores, contact info, and 30-day operational activity in one view.",
        hotspots: [
          {
            id: "staff-activity",
            x: 50,
            y: 78,
            label: "30-Day Activity Metrics",
            description: "Tracks transactions processed, total actions, and login count for accountability.",
          },
        ],
      },
    ],
  },
  {
    id: "reports",
    number: 10,
    title: "Reports & Business Analytics",
    shortTitle: "Reports & BI",
    badge: "Advanced BI on Pro & Enterprise",
    summary:
      "Turn daily transactions, inventory movements, and expenses into clear business insights — including Executive Overview, Profit & Loss, Cash Flow, Branch Comparisons, and the AI Business Adviser.",
    highlights: [
      "Executive Overview, Business Health, Sales Analytics, Profit & Loss, Cash Flow, and Balance Sheet.",
      "Payment Analytics, Credit & Debt, Returns & Refunds, Tax & VAT, and Sales & Cash Forecast.",
      "AI Business Adviser answers plain-English questions using your actual business records.",
    ],
    screens: [
      {
        title: "Business Intelligence Hub",
        image: "/demo-screens/10-bi-reports.jpg",
        alt: "Storler Business Intelligence screen with Executive Overview, AI Adviser, Sales Analytics, and Profit & Loss",
        caption: "All financial, sales, and operational reports organized in one place.",
        hotspots: [
          {
            id: "bi-ai",
            x: 50,
            y: 45,
            label: "AI Business Adviser",
            description: "Generates monthly executive summaries and answers questions about margins, debt, and expenses.",
          },
        ],
      },
      {
        title: "Financial & Operational Analytics",
        image: "/demo-screens/10b-bi-analytics.jpg",
        alt: "Storler Business Intelligence secondary reports including Payment Analytics, Credit & Debt, Tax & VAT",
        caption: "Monitor receivables, returns, tax summaries, SLA turnaround times, and forecasts.",
        hotspots: [
          {
            id: "bi-ops",
            x: 50,
            y: 52,
            label: "Deep Operational Reports",
            description: "Track payment methods, outstanding customer credit, refunds, and warehouse turnaround.",
          },
        ],
      },
    ],
  },
  {
    id: "stores",
    number: 11,
    title: "Business & Multi-Store Management",
    shortTitle: "Multi-Store",
    badge: "Pro (Up to 3) · Enterprise (Unlimited)",
    summary:
      "Manage one store or a multi-branch network with complete data isolation. Switch your active store in one tap and configure flexible pricing rules across your business.",
    highlights: [
      "Compare staff count, product count, and revenue across all branches.",
      "Switch active stores instantly with searchable branch codes and locations.",
      "Configure Universal Pricing Engine policies and custom price lists on Pro & Enterprise.",
    ],
    screens: [
      {
        title: "Branch Directory & Performance",
        image: "/demo-screens/11-stores-list.jpg",
        alt: "Storler Stores list showing multiple branches with staff, products, and revenue metrics",
        caption: "View every active branch, its address, staff count, product count, and revenue.",
        hotspots: [
          {
            id: "stores-cards",
            x: 50,
            y: 50,
            label: "Per-Branch Performance Cards",
            description: "See each store's active status, team size, catalogue count, and revenue side by side.",
          },
        ],
      },
      {
        title: "Instant Store Switcher",
        image: "/demo-screens/11b-store-switcher.jpg",
        alt: "Storler Switch Store bottom sheet modal with search and active store highlight",
        caption: "Search and switch your active working store without logging out.",
        hotspots: [
          {
            id: "store-switch-list",
            x: 50,
            y: 66,
            label: "Searchable Store Switcher",
            description: "Selecting a store immediately updates POS, inventory, transactions, and dashboard data.",
          },
        ],
      },
    ],
  },
  {
    id: "data-export",
    number: 12,
    title: "Business Data Export (PDF, Excel & CSV)",
    shortTitle: "Data Export",
    badge: "Pro & Enterprise Exclusive",
    summary:
      "Download complete backups or accounting-ready reports of your entire business or a single store in formatted PDF, multi-worksheet Excel (.xlsx), or CSV.",
    highlights: [
      "Available exclusively on Professional (Pro) and Enterprise subscription plans.",
      "Choose Entire Business scope (all stores) or Active Store only.",
      "Pick from 8 modules: Business, Products, Inventory, Sales, Payments, Customers, Expenses, and Staff.",
    ],
    screens: [
      {
        title: "Business Data Export",
        image: "/demo-screens/12-data-export.jpg",
        alt: "Storler Business Data Export screen with Entire Business/Active Store scope, Excel/PDF/CSV formats, and 8 data modules",
        caption: "Select scope, choose Excel (.xlsx), PDF, or CSV, check desired modules, and export.",
        hotspots: [
          {
            id: "exp-scope",
            x: 50,
            y: 22,
            label: "Business vs Store Scope",
            description: "Export all branches together or isolate records for the currently active store.",
          },
          {
            id: "exp-format",
            x: 50,
            y: 36,
            label: "Excel, PDF & CSV Formats",
            description: "Generate multi-sheet .xlsx workbooks, formatted multi-page PDFs, or UTF-8 CSV files.",
          },
          {
            id: "exp-modules",
            x: 50,
            y: 62,
            label: "8 Selectable Data Modules",
            description: "Include Business Profile, Products & Barcodes, Inventory, Sales, Payments, Customers, Expenses, and Staff.",
          },
        ],
      },
    ],
  },
];
