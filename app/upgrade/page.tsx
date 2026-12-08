"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  Smartphone,
  Crown,
  Download,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Globe,
} from "lucide-react";

const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL || "";
const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL || "";
const DIRECT_APK_URL = process.env.NEXT_PUBLIC_DIRECT_APK_URL || "";
const UPGRADE_URL = process.env.NEXT_PUBLIC_UPGRADE_URL || "/#pricing";

function UpgradeContent() {
  const searchParams = useSearchParams();
  const [userName, setUserName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [planCode, setPlanCode] = useState(searchParams.get("plan") || "FREE");
  const [subStatus, setSubStatus] = useState(searchParams.get("status") || "ACTIVE");

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem("storlerUserSummary");
      if (rawUser) {
        const parsed = JSON.parse(rawUser);
        if (parsed.name) setUserName(parsed.name);
        if (parsed.businessName) setBusinessName(parsed.businessName);
      }
      const rawSub = localStorage.getItem("storlerSubscription");
      if (rawSub) {
        const parsed = JSON.parse(rawSub);
        if (parsed.planCode) setPlanCode(parsed.planCode);
        if (parsed.status) setSubStatus(parsed.status);
      }
    } catch {}
  }, []);

  const isExpired = subStatus === "EXPIRED" || subStatus === "NONE";

  const renderDownloadButton = (
    label: string,
    sublabel: string,
    href: string,
    variant: "dark" | "indigo" | "outline"
  ) => {
    const baseClasses =
      variant === "indigo"
        ? "bg-[#5145CD] text-white hover:bg-[#4035B5] shadow-md shadow-indigo-200"
        : variant === "dark"
        ? "bg-[#17152F] text-white hover:bg-[#242147]"
        : "border-2 border-indigo-200 bg-indigo-50/70 text-[#4035B5] hover:bg-indigo-100";

    if (!href) {
      return (
        <button
          type="button"
          onClick={() =>
            alert(
              `${label} link is not configured yet. Please check back shortly or contact Storler support.`
            )
          }
          className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition ${baseClasses}`}
        >
          <div className="flex items-center gap-3">
            <Download size={18} className="shrink-0" />
            <div>
              <div className="text-sm font-bold leading-tight">{label}</div>
              <div className="text-[11px] opacity-80">{sublabel}</div>
            </div>
          </div>
          <ArrowRight size={16} className="shrink-0 opacity-80" />
        </button>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition ${baseClasses}`}
      >
        <div className="flex items-center gap-3">
          <Download size={18} className="shrink-0" />
          <div>
            <div className="text-sm font-bold leading-tight">{label}</div>
            <div className="text-[11px] opacity-80">{sublabel}</div>
          </div>
        </div>
        <ArrowRight size={16} className="shrink-0 opacity-80" />
      </a>
    );
  };

  return (
    <main className="min-h-screen bg-[#F7F7FF] text-[#172033]">
      {/* Top Bar */}
      <header className="border-b border-indigo-100/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5145CD] text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              storler<span className="text-[#5145CD]">.</span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#5145CD]"
          >
            <ArrowLeft size={14} />
            Back to website
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        {/* Hero Notice */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#5145CD]">
            <Globe size={13} />
            Current Plan: {planCode} {isExpired ? "(Expired)" : ""}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {userName ? `Hi ${userName}, ` : ""}
            {isExpired
              ? "Renew or upgrade to unlock the Enterprise Web Portal"
              : "The Enterprise Web Portal requires an Enterprise plan"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            {businessName ? (
              <>
                Your workspace <strong>{businessName}</strong> is currently on the{" "}
                <strong>{planCode}</strong> plan.{" "}
              </>
            ) : null}
            Upgrade to <strong>Storler Enterprise</strong> to manage your business from the full Web Portal, or download the{" "}
            <strong>Storler Mobile App</strong> to run your POS, inventory, sales, and receipts on the go.
          </p>
        </div>

        {/* Two Action Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Card 1: Upgrade to Enterprise */}
          <section className="flex flex-col justify-between rounded-2xl border-2 border-[#5145CD]/25 bg-white p-6 shadow-lg shadow-indigo-100/50 sm:p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD]">
                <Crown size={22} />
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-[#172033]">
                Upgrade to Storler Enterprise
              </h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Unlock full desktop & web portal control built for multi-branch operations and growing organizations.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
                {[
                  "Full Enterprise Web Portal access across all browsers",
                  "Unlimited businesses, stores, products, staff & warehouses",
                  "Product Catalogue Builder & PDF Export",
                  "Quotation Management & 1-click Convert to Sale",
                  "AI Business Intelligence, Forecasts & Custom Templates",
                  "500 AI Product Studio image enhancements / month",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-gray-100">
              <Link
                href={UPGRADE_URL}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#5145CD] px-5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-[#4035B5]"
              >
                Upgrade to Enterprise Plan
                <ArrowRight size={16} />
              </Link>
              <p className="mt-2.5 text-center text-[11px] text-gray-500 flex items-center justify-center gap-1">
                <ShieldCheck size={13} className="text-emerald-600" />
                Instant activation · All your existing data stays intact
              </p>
            </div>
          </section>

          {/* Card 2: Download Mobile App */}
          <section className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-lg shadow-slate-100/70 sm:p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Smartphone size={22} />
              </div>

              <h2 className="mt-4 text-xl font-extrabold text-[#172033]">
                Operate with the Storler Mobile App
              </h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Your <strong>{planCode}</strong> plan works seamlessly on the Storler Mobile App — manage sales, POS receipts, Bluetooth printing, inventory, and customers right from your phone.
              </p>

              <div className="mt-6 space-y-3">
                {renderDownloadButton(
                  "Download on Google Play",
                  "Official Android App",
                  PLAY_STORE_URL,
                  "dark"
                )}
                {renderDownloadButton(
                  "Download on App Store",
                  "Official iOS App for iPhone & iPad",
                  APP_STORE_URL,
                  "indigo"
                )}
                {renderDownloadButton(
                  "Direct Android APK Download",
                  "Install directly without Play Store",
                  DIRECT_APK_URL,
                  "outline"
                )}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-500">
                Signed in with the wrong account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#5145CD] hover:underline"
                >
                  Switch account
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default function UpgradePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F7FF] text-sm text-gray-500">
          Loading...
        </div>
      }
    >
      <UpgradeContent />
    </Suspense>
  );
}
