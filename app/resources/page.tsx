"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Download,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Layers,
  ShieldCheck,
  Smartphone,
  AlertCircle,
} from "lucide-react";

const MANUAL_URL = "/docs/Storler-User-Manual.pdf";

export default function ResourcesPage() {
  const [downloadError, setDownloadError] = useState("");
  const [checking, setChecking] = useState(false);

  const handleManualDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setDownloadError("");
    setChecking(true);
    try {
      const res = await fetch(MANUAL_URL, { method: "HEAD" });
      if (!res.ok) {
        setDownloadError("The User Manual PDF is temporarily unavailable. Please try again shortly or contact support.");
        return;
      }
      const a = document.createElement("a");
      a.href = MANUAL_URL;
      a.download = "Storler-User-Manual.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      setDownloadError("Unable to reach the document server. Please check your connection and try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F7FF] text-[#172033]">
      {/* Hero */}
      <section className="border-b border-indigo-100 bg-white py-14 lg:py-18">
        <div className="container-wide max-w-5xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#5145CD]">
            <BookOpen size={13} />
            Storler Help Centre &amp; Resources
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#172033] sm:text-4xl">
            Everything you need to run your business on Storler.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Download the complete illustrated Storler User Manual, explore how the Universal Pricing
            Engine works, compare live subscription entitlements, and get onboarding guidance for your team.
          </p>

          {/* Primary User Manual Download Card */}
          <div className="mt-8 rounded-2xl border border-indigo-200 bg-gradient-to-br from-[#17152F] to-[#262052] p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-200">
                  COMPLETE 23-CHAPTER ILLUSTRATED GUIDE · v3.0
                </span>
                <h2 className="mt-3 text-xl font-extrabold sm:text-2xl">
                  Storler Complete User Manual (Web &amp; PDF)
                </h2>
                <p className="mt-2 text-xs leading-6 text-indigo-100 sm:text-sm">
                  Beginner-friendly step-by-step instructions covering onboarding, products, automatic
                  barcodes, Mobile POS, payment verification, warehouse release, Bluetooth printers,
                  staff permissions, reports, and business data exports.
                </p>
              </div>
              <div className="flex flex-wrap shrink-0 gap-2.5">
                <Link
                  href="/manual"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#17152F] shadow-md transition hover:bg-indigo-50"
                >
                  <BookOpen size={17} />
                  Read Online
                </Link>
                <a
                  href={MANUAL_URL}
                  download="Storler-User-Manual.pdf"
                  onClick={handleManualDownload}
                  aria-label="Download the complete Storler User Manual as a PDF"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-emerald-400"
                >
                  <Download size={17} />
                  {checking ? "Preparing PDF…" : "Download PDF"}
                </a>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Interactive Demo <ArrowRight size={15} />
                </Link>
              </div>
            </div>
            {downloadError && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-500/20 px-3 py-2 text-xs text-red-100">
                <AlertCircle size={15} />
                <span>{downloadError}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-12 lg:py-16">
        <div className="container-wide max-w-5xl">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD]">
                <Smartphone size={20} />
              </div>
              <h3 className="mt-4 text-base font-bold">Mobile POS vs Web Portal</h3>
              <p className="mt-2 text-xs leading-5 text-gray-600">
                POS checkout, barcode/QR scanning, and Bluetooth thermal printing run exclusively in the
                Storler Mobile App. The Enterprise Web Dashboard powers multi-store analytics, pricing
                configuration, accounting, procurement, and team management.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Layers size={20} />
              </div>
              <h3 className="mt-4 text-base font-bold">Universal Pricing Engine</h3>
              <p className="mt-2 text-xs leading-5 text-gray-600">
                Configure fixed pricing, retail/wholesale price lists, quantity tiers, customer contracts,
                controlled negotiation with manager approval tokens, alternative selling units, and
                scheduled promotions from one centralized engine.
              </p>
              <Link
                href="/#pricing-engine"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#5145CD] hover:underline"
              >
                Explore Pricing Engine <ArrowRight size={13} />
              </Link>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <ShieldCheck size={20} />
              </div>
              <h3 className="mt-4 text-base font-bold">Plans &amp; Role Permissions</h3>
              <p className="mt-2 text-xs leading-5 text-gray-600">
                Every feature is protected by granular Role-Based Access Control (RBAC) and live
                subscription entitlements. View current Free, Basic, Pro, and Enterprise limits anytime.
              </p>
              <Link
                href="/#pricing"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#5145CD] hover:underline"
              >
                Compare Live Plans <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Quick Onboarding Checklist */}
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-[#172033]">Quick Getting Started Checklist</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Create your Storler account and complete business & store onboarding",
                "Download the Storler Mobile App (Android / iOS / APK) for POS operations",
                "Add products with SKUs, barcodes, cost prices, and selling units",
                "Configure Pricing Settings, Price Lists, and staff negotiation limits",
                "Invite sales, finance, and warehouse staff with role-based permissions",
                "Process your first QR-verified sale, payment, warehouse release, and receipt",
              ].map((step) => (
                <div key={step} className="flex items-start gap-2.5 text-xs text-gray-700 sm:text-sm">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5145CD] hover:underline"
              >
                <HelpCircle size={15} /> Need onboarding help? Contact Support
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#4035B5]"
              >
                Create Free Account <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
