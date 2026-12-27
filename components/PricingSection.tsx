"use client";

import { Fragment, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Minus,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Lock,
  HelpCircle,
  Tag,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import {
  CANONICAL_PLANS,
  PLAN_COMPARISON_ROWS,
  BillingPeriodCode,
  PlanDefinition,
  getAllPlanBillingOptions,
  calculatePlanBillingOption,
  formatMoneyAmount,
  formatPlanPrice,
} from "@/lib/plans-data";

const PRICING_FAQS = [
  {
    q: "How do multi-month billing discounts work?",
    a: "All paid plans (Basic, Professional, and Enterprise) offer 4 billing periods: Monthly (standard rate), 3 Months (Save 5%), 6 Months (Save 10%), and Yearly (Save 15%). Discounts apply to the total amount for the selected period while every plan feature stays identical.",
  },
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

function addMonths(date: Date, months: number): Date {
  const targetMonthIndex = date.getMonth() + months;
  const targetYear = date.getFullYear() + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  return new Date(targetYear, targetMonth, Math.min(date.getDate(), lastDay));
}

function formatDateDisplay(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function PricingSection({ showFaq = true }: { showFaq?: boolean }) {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  // Interactive 4-step selection flow: 1 = Select Plan, 2 = Select Billing Period, 3 = Review Summary -> Step 4 = Proceed
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPlanCode, setSelectedPlanCode] = useState<PlanDefinition["code"] | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<BillingPeriodCode>("MONTHLY");
  const flowRef = useRef<HTMLDivElement>(null);

  const selectedPlan =
    CANONICAL_PLANS.find((p) => p.code === selectedPlanCode) || null;
  const billingOptions = selectedPlan
    ? getAllPlanBillingOptions(selectedPlan, currency)
    : [];
  const selectedOption = selectedPlan
    ? calculatePlanBillingOption(selectedPlan, selectedPeriod, currency)
    : null;

  const handleChoosePlan = (plan: PlanDefinition) => {
    setSelectedPlanCode(plan.code);
    setSelectedPeriod("MONTHLY");
    setStep(2);
    setTimeout(() => {
      flowRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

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

  const startDate = new Date();
  const expiryDate = selectedOption
    ? addMonths(startDate, selectedOption.months)
    : startDate;

  return (
    <div className="space-y-14" ref={flowRef}>
      {/* Currency Toggle + Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">
            Transparent Plans · Save Up to 15% With Longer Billing Periods
          </p>
          <p className="mt-1 text-sm text-gray-600">
            1. Choose your plan → 2. Select Monthly, 3 Months, 6 Months, or Yearly → 3. Review your exact total before signing up.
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

      {/* Stepper Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 shadow-xs">
        {[
          { num: 1 as const, label: "1. Select Plan" },
          { num: 2 as const, label: "2. Select Billing Period" },
          { num: 3 as const, label: "3. Review & Proceed" },
        ].map((item, idx) => {
          const isActive = step === item.num;
          const isDone = step > item.num;
          const canClick = item.num < step;
          return (
            <Fragment key={item.num}>
              <button
                type="button"
                disabled={!canClick}
                onClick={() => canClick && setStep(item.num)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  isActive
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : isDone
                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                      : "bg-gray-100 text-gray-400 cursor-default"
                }`}
              >
                {isDone && <Check size={13} />}
                {item.label}
              </button>
              {idx < 2 && <span className="text-gray-300 hidden sm:inline">→</span>}
            </Fragment>
          );
        })}
      </div>

      {/* STEP 1: SELECT PLAN */}
      {step === 1 && (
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
                  {plan.priceNGN > 0
                    ? "Save 5% (3 mo), 10% (6 mo), or 15% (Yearly)"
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

              {plan.code === "FREE" ? (
                <Link
                  href="/signup?plan=FREE"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-900 transition hover:border-[#5145CD] hover:bg-indigo-50 hover:text-[#5145CD]"
                >
                  {plan.cta}
                  <ArrowRight size={14} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => handleChoosePlan(plan)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    plan.popular
                      ? "bg-[#5145CD] text-white shadow-sm shadow-indigo-200 hover:bg-[#4035B5]"
                      : "border border-gray-200 bg-gray-50 text-gray-900 hover:border-[#5145CD] hover:bg-indigo-50 hover:text-[#5145CD]"
                  }`}
                >
                  Select {plan.shortName} Plan
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* STEP 2: SELECT BILLING PERIOD */}
      {step === 2 && selectedPlan && (
        <div className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5145CD]">
                Step 2 of 3 · Selected Plan: {selectedPlan.name}
              </span>
              <h3 className="mt-1 text-xl font-black text-gray-900">
                Choose Your Billing Period
              </h3>
              <p className="mt-1 text-xs text-gray-600">
                Standard monthly fee: <strong>{formatMoneyAmount(currency === "NGN" ? selectedPlan.priceNGN : selectedPlan.priceUSD, currency)}/month</strong>. Longer commitments unlock automatic savings with the exact same plan features.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-bold text-gray-700 hover:border-[#5145CD] hover:text-[#5145CD] cursor-pointer"
            >
              <ArrowLeft size={14} /> Change Plan
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {billingOptions.map((opt) => {
              const isSelected = selectedPeriod === opt.billingPeriod;
              const hasDiscount = opt.discountPercent > 0;
              const isBestValue = opt.billingPeriod === "YEARLY";
              return (
                <button
                  key={opt.billingPeriod}
                  type="button"
                  onClick={() => setSelectedPeriod(opt.billingPeriod)}
                  className={`flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[#5145CD] bg-indigo-50/40 shadow-md shadow-indigo-100/50"
                      : "border-gray-200 bg-white hover:border-indigo-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-gray-900">
                        {opt.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          isBestValue
                            ? "bg-emerald-600 text-white"
                            : hasDiscount
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {hasDiscount && <Tag size={11} />}
                        {opt.badge}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-gray-900">
                        {formatMoneyAmount(opt.totalAmount, currency)}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {opt.months === 1 ? "/ month" : "total"}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatMoneyAmount(opt.grossAmount, currency)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
                    <span className="font-semibold text-gray-600">
                      {formatMoneyAmount(opt.equivalentMonthlyPrice, currency)}/month
                    </span>
                    {hasDiscount ? (
                      <span className="font-extrabold text-emerald-700">
                        You save {formatMoneyAmount(opt.discountAmount, currency)}
                      </span>
                    ) : (
                      <span className="text-gray-400">Standard rate</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Plans
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-6 py-3 text-xs font-bold text-white shadow-sm shadow-indigo-200 hover:bg-[#4035B5] cursor-pointer"
            >
              Review Subscription Summary
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 & 4: REVIEW SUBSCRIPTION SUMMARY -> PROCEED */}
      {step === 3 && selectedPlan && selectedOption && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5145CD]">
                Step 3 of 3 · Subscription Summary
              </span>
              <h3 className="mt-1 text-xl font-black text-gray-900">
                Review Your Plan &amp; Billing Period
              </h3>
            </div>
            <span className="inline-flex items-center rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-extrabold text-[#5145CD]">
              {selectedPlan.shortName} · {selectedOption.label}
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Selected Plan</span>
              <span className="font-bold text-gray-900">{selectedPlan.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Billing Period</span>
              <span className="font-bold text-gray-900">
                {selectedOption.label} ({selectedOption.months}{" "}
                {selectedOption.months === 1 ? "Month" : "Months"})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Standard Monthly Price</span>
              <span className="font-bold text-gray-900">
                {formatMoneyAmount(selectedOption.baseMonthlyPrice, currency)}/month
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal ({selectedOption.months} mo)</span>
              <span className="font-bold text-gray-900">
                {formatMoneyAmount(selectedOption.grossAmount, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Billing-Period Discount</span>
              <span
                className={`font-bold ${
                  selectedOption.discountPercent > 0 ? "text-emerald-700" : "text-gray-500"
                }`}
              >
                {selectedOption.discountPercent > 0
                  ? `-${selectedOption.discountPercent}% (-${formatMoneyAmount(
                      selectedOption.discountAmount,
                      currency,
                    )})`
                  : "0%"}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
              <div>
                <div className="text-base font-extrabold text-gray-900">
                  Total Amount Payable
                </div>
                <div className="text-xs text-gray-500">
                  Equivalent to{" "}
                  {formatMoneyAmount(selectedOption.equivalentMonthlyPrice, currency)}/month
                </div>
              </div>
              <div className="text-3xl font-black text-[#5145CD]">
                {formatMoneyAmount(selectedOption.totalAmount, currency)}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-700">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Calendar size={14} className="text-[#5145CD]" />
              Estimated Start: {formatDateDisplay(startDate)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Calendar size={14} className="text-emerald-600" />
              Estimated Renewal: {formatDateDisplay(expiryDate)}
            </span>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 flex items-start gap-2.5 text-xs text-emerald-900">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
            <span>
              Your selection ({selectedPlan.shortName} — {selectedOption.label},{" "}
              {formatMoneyAmount(selectedOption.totalAmount, currency)}) is carried into account setup so your exact plan and billing period are preserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                <ArrowLeft size={14} /> Change Period
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Change Plan
              </button>
            </div>

            <Link
              href={`/signup?plan=${selectedPlan.code}&period=${selectedOption.billingPeriod}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-6 py-3 text-xs font-bold text-white shadow-md shadow-indigo-200 hover:bg-[#4035B5]"
            >
              Proceed to Create Account
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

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
