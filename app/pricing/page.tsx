import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import PricingSection from "@/components/PricingSection";

export const metadata: Metadata = {
  title: "Pricing & Plans — Free, Basic, Professional & Enterprise",
  description:
    "Compare Storler subscription plans (Free ₦0, Basic ₦3,500, Professional ₦8,500, Enterprise from ₦20,000). Transparent limits for stores, products, staff, barcodes, pricing models, and business data exports.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Storler Pricing & Plans",
    description:
      "Simple, transparent pricing aligned with real platform entitlements. Start free or try any paid plan for 14 days.",
    url: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <main className="bg-[#F8F9FC] pt-24 pb-20">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#5145CD]">
            Your Business. Every Operation. One Platform.
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            Simple pricing that scales with your business
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            Start on Free forever, add up to 3 eligible staff on Basic, or unlock multi-store operations,
            advanced pricing models, barcode configuration, and PDF/Excel/CSV data exports on Pro and Enterprise.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#4035B5]"
            >
              Create Your Account <ArrowRight size={14} />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-800 hover:border-[#5145CD] hover:text-[#5145CD]"
            >
              <PlayCircle size={15} /> Watch Product Demo
            </Link>
          </div>
        </div>

        <PricingSection showFaq />
      </div>
    </main>
  );
}
