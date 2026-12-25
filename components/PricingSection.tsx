"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight, Sparkles, Lock, HelpCircle } from "lucide-react";
import {
  CANONICAL_PLANS,
  PLAN_COMPARISON_ROWS,
  formatPlanPrice,
} from "@/lib/plans-data";

const PRICING_FAQS = [
  {
    q: "How does staff counting work on the Basic plan?",
    a: "The business owner account is excluded from the staff quota. On the Basic plan (₦3,500/month), you can add up to 3 eligible staff members (e.g., Sales Attendant, Finance Cashier, Warehouse Staff) in addition to your owner account.",
  },
  {
    q: "Which plans include automatic barcode generation vs advanced barcode configuration?",
    a: "Every plan — including Free and Basic — automatically generates a unique Code 128 barcode for every product you create. Advanced barcode configuration, label customization, and barcode selection settings are available on Professional and Enterprise plans.",
  },
  {
    q: "Which plans include Full Business Data Export (PDF, Excel, CSV)?",
    a: "Full business and individual-store data exports in PDF, Excel (.xlsx), and CSV formats are exclusively available on Professional (Pro) and Enterprise plans.",
  },
  {
    q: "Is the Warehouse Release workflow available on Free and Basic plans?",
    a: "Yes. The connected sales-to-payment-to-warehouse release workflow is available across all subscription tiers, subject to each user's assigned role permissions and payment verification.",
  },
  {
    q: "Can I upgrade or switch plans at any time?",
    a: "Yes. You can start on Free or a 14-day trial on Basic, Professional, or Enterprise and upgrade directly from the mobile app or web portal whenever your business needs more stores, staff, advanced pricing, or data exports.",
  },
];

export default function PricingSection({ showFaq = true }: { showFaq?: boolean }) {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");

  const groupedRows = PLAN_COMPARISON_ROWS.reduce<Record<string, typeof PLAN_COMPARISON_ROWS>>(
    (acc, row) => {
      if (!acc[row.category]) acc[row.category] = [];
      acc[row.category].push(row);
      return acc;
    },
    {},
  );

  const renderCell = (val: string | boolean) => {
    if (val === true) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          <Check size={13} /> Included
        </span>
      );
    }
    if (val === false) {
      return (
        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
          <Minus size={13} /> Not included
        </span>
      );
    }
    return <span className="text-xs font-semibold text-gray-800">{val}</span>;
  };

  return (
    <div className="space-y-14">
      {/* Currency Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
            Transparent Plans · Aligned With Live Entitlements
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Start free or try any paid plan for 14 days. Every limit and feature matches Storler&apos;s live backend enforcement.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-gray-200 bg-white p-1 shadow-xs">
          {(["NGN", "USD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                currency === c
                  ? "bg-[#5145CD] text-white shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {c === "NGN" ? "NGN (₦)" : "USD ($)"}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Plan Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {CANONICAL_PLANS.map((plan) => (
          <div
            key={plan.code}
            className={`relative flex flex-col rounded-2xl border p-6 transition ${
              plan.popular
                ? "border-[#5145CD] bg-white shadow-lg shadow-indigo-100/80 ring-2 ring-[#5145CD]/15"
                : "border-gray-200 bg-white shadow-xs hover:border-indigo-200"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#5145CD] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                <Sparkles size={12} /> Most Popular
              </span>
            )}

            <div className="mb-4">
              <h3 className="text-base font-extrabold text-gray-900">{plan.shortName}</h3>
              <p className="mt-1 min-h-[36px] text-xs leading-5 text-gray-600">
                {plan.description}
              </p>
            </div>

            <div className="mb-5 border-b border-gray-100 pb-5">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black tracking-tight text-gray-900">
                  {formatPlanPrice(plan, currency)}
                </span>
                <span className="text-xs font-medium text-gray-500">
                  {plan.priceNGN === 0 ? "/ forever" : "/ month"}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                {plan.trialDays > 0
                  ? `Includes ${plan.trialDays}-day free trial`
                  : "No credit card required"}
              </p>
            </div>

            <ul className="mb-6 flex-1 space-y-2.5 text-xs text-gray-700">
              {plan.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.ctaHref}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                plan.popular
                  ? "bg-[#5145CD] text-white shadow-sm shadow-indigo-200 hover:bg-[#4035B5]"
                  : "border border-gray-200 bg-gray-50 text-gray-900 hover:border-[#5145CD] hover:bg-indigo-50 hover:text-[#5145CD]"
              }`}
            >
              {plan.cta}
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>

      {/* Full Feature & Entitlement Comparison Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
        <div className="border-b border-gray-100 bg-gray-50/70 px-6 py-4">
          <h3 className="text-base font-extrabold text-gray-900">
            Complete Plan Comparison
          </h3>
          <p className="mt-0.5 text-xs text-gray-600">
            Clear breakdown of included features, plan limits, and Pro/Enterprise capabilities.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-white text-xs font-bold text-gray-900">
                <th className="px-6 py-3.5 w-[36%]">Feature / Limit</th>
                <th className="px-4 py-3.5 text-center">Free</th>
                <th className="px-4 py-3.5 text-center">Basic</th>
                <th className="px-4 py-3.5 text-center bg-indigo-50/50 text-[#5145CD]">
                  Professional
                </th>
                <th className="px-4 py-3.5 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {Object.entries(groupedRows).map(([category, rows]) => (
                <Fragment key={category}>
                  <tr className="bg-gray-50/80">
                    <td
                      colSpan={5}
                      className="px-6 py-2 text-[11px] font-extrabold uppercase tracking-wider text-gray-500"
                    >
                      {category}
                    </td>
                  </tr>
                  {rows.map((row) => (
                    <tr key={row.label} className="hover:bg-gray-50/40">
                      <td className="px-6 py-3">
                        <div className="font-semibold text-gray-900">{row.label}</div>
                        {row.hint && (
                          <div className="mt-0.5 text-[11px] text-gray-500">{row.hint}</div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">{renderCell(row.values.FREE)}</td>
                      <td className="px-4 py-3 text-center">{renderCell(row.values.BASIC)}</td>
                      <td className="px-4 py-3 text-center bg-indigo-50/30">
                        {renderCell(row.values.PRO)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {renderCell(row.values.ENTERPRISE)}
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why Upgrade Note */}
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5145CD] text-white">
            <Lock size={18} />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-gray-900">
              No hidden lockouts — discover and upgrade as you grow
            </h4>
            <p className="mt-1 text-xs leading-5 text-gray-600 max-w-2xl">
              Features on higher tiers remain visible inside Storler with clear plan badges so your team always understands what upgrading to Professional or Enterprise unlocks — without confusing errors.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#5145CD] border border-indigo-200 hover:bg-indigo-50"
        >
          Talk to Sales <ArrowRight size={14} />
        </Link>
      </div>

      {/* Pricing FAQ */}
      {showFaq && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle size={18} className="text-[#5145CD]" />
            <h3 className="text-lg font-extrabold text-gray-900">Pricing &amp; Plan FAQs</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PRICING_FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs"
              >
                <h4 className="text-sm font-bold text-gray-900">{item.q}</h4>
                <p className="mt-2 text-xs leading-6 text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
