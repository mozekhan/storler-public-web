"use client";

import { useEffect, useState, Suspense, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Smartphone,
  Crown,
  Download,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Globe,
  RefreshCw,
  Building2,
} from "lucide-react";
import { StorlerLogo } from "@/components/StorlerLogo";
import { APP_DOWNLOADS } from "@/lib/app-downloads";
import { api } from "@/lib/api";

const UPGRADE_URL = process.env.NEXT_PUBLIC_UPGRADE_URL || "/#pricing";
const ENTERPRISE_URL =
  process.env.NEXT_PUBLIC_ENTERPRISE_URL || "http://localhost:3001";

function UpgradeContent() {
  const searchParams = useSearchParams();
  const [userName, setUserName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [planCode, setPlanCode] = useState(
    (searchParams.get("plan") || "FREE").toUpperCase()
  );
  const [subStatus, setSubStatus] = useState(
    (searchParams.get("status") || "ACTIVE").toUpperCase()
  );
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [activeBusinessId, setActiveBusinessId] = useState("");
  const [checking, setChecking] = useState(false);
  const [entPlan, setEntPlan] = useState<any>(null);

  useEffect(() => {
    api
      .get("/public/plans")
      .then((res) => {
        const rows = Array.isArray(res.data?.data) ? res.data.data : [];
        const found = rows.find((p: any) => String(p.code || "").toUpperCase() === "ENTERPRISE");
        if (found) setEntPlan(found);
      })
      .catch(() => {});
  }, []);
  const [switching, setSwitching] = useState(false);

  const recheckSubscription = useCallback(async (bizId?: string) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
    if (!token) return;
    setChecking(true);
    try {
      const targetBiz = bizId || localStorage.getItem("activeBusinessId") || "";
      const res = await api.get("/subscriptions/current", {
        headers: targetBiz ? { "x-business-id": targetBiz } : undefined,
      });
      const d = res.data?.data || {};
      const sub = d.subscription || {};
      const plan = d.plan || {};
      const code = String(plan.code || sub.planCode || "FREE").toUpperCase();
      const st = String(sub.status || "ACTIVE").toUpperCase();
      setPlanCode(code);
      setSubStatus(st);
      const isEnterpriseActive =
        ["ACTIVE", "TRIAL", "PAST_DUE"].includes(st) &&
        (plan.features?.enterpriseDashboard === true ||
          code === "ENTERPRISE" ||
          code.startsWith("ENTERPRISE"));
      if (isEnterpriseActive) {
        window.location.href = ENTERPRISE_URL;
      }
    } catch {
      // stay on gate page
    } finally {
      setChecking(false);
    }
  }, []);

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
        if (parsed.planCode) setPlanCode(String(parsed.planCode).toUpperCase());
        if (parsed.status) setSubStatus(String(parsed.status).toUpperCase());
      }
      const savedBizId = localStorage.getItem("activeBusinessId") || "";
      setActiveBusinessId(savedBizId);

      const token = localStorage.getItem("accessToken");
      if (token) {
        api
          .get("/businesses")
          .then((res) => {
            const list =
              res.data?.data?.businesses ||
              (Array.isArray(res.data?.data) ? res.data.data : []);
            setBusinesses(list);
            if (!savedBizId && list[0]?._id) {
              setActiveBusinessId(list[0]._id);
            }
          })
          .catch(() => {});
      }
    } catch {}
  }, []);

  const handleSwitchBusiness = async (nextBizId: string) => {
    if (!nextBizId || nextBizId === activeBusinessId) return;
    setSwitching(true);
    try {
      await api.post("/users/switch-business", { businessId: nextBizId });
      localStorage.setItem("activeBusinessId", nextBizId);
      setActiveBusinessId(nextBizId);
      const found = businesses.find((b) => String(b._id) === String(nextBizId));
      if (found?.name) setBusinessName(found.name);
      await recheckSubscription(nextBizId);
    } catch {
      // keep current state
    } finally {
      setSwitching(false);
    }
  };

  const isExpired = subStatus === "EXPIRED" || subStatus === "CANCELLED";

  const renderDownloadBtn = (
    label: string,
    sublabel: string,
    url: string,
    { primary = false, isApk = false }: { primary?: boolean; isApk?: boolean } = {}
  ) => (
    <a
      href={url}
      download={isApk ? "storler.apk" : undefined}
      target={isApk ? undefined : "_blank"}
      rel={isApk ? undefined : "noopener noreferrer"}
      className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition ${
        primary
          ? "bg-[#5145CD] text-white hover:bg-[#4035B5] shadow-md shadow-indigo-200"
          : "border border-gray-200 bg-white text-gray-900 hover:border-indigo-300 hover:bg-indigo-50/40"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
            primary ? "bg-white/15" : "bg-indigo-50 text-[#5145CD]"
          }`}
        >
          <Download size={17} />
        </div>
        <div className="text-left">
          <div className="text-sm font-bold leading-tight">{label}</div>
          <div className="text-[11px] opacity-80">{sublabel}</div>
        </div>
      </div>
      <ArrowRight size={15} className="shrink-0 opacity-80" />
    </a>
  );

  return (
    <main className="min-h-screen bg-[#F7F7FF] text-[#172033]">
      {/* Single Clean Gate Header */}
      <header className="border-b border-indigo-100/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/" className="inline-flex items-center">
            <StorlerLogo
              variant="icon"
              size={34}
              showWordmark
              subtitle="AI BUSINESS OS"
              theme="light"
            />
          </Link>

          <div className="flex items-center gap-2.5">
            {businesses.length > 1 && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/60 px-2.5 py-1.5">
                <Building2 size={14} className="text-[#5145CD] shrink-0" />
                <select
                  aria-label="Switch business"
                  disabled={switching}
                  value={activeBusinessId}
                  onChange={(e) => handleSwitchBusiness(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
                >
                  {businesses.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              <ArrowLeft size={13} />
              Back to website
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        {/* Hero Notice */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#5145CD]">
            <Globe size={13} />
            Current Plan: {planCode} {isExpired ? `(${subStatus})` : ""}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {userName ? `Hi ${userName}, ` : ""}
            {isExpired
              ? "Your Enterprise subscription has expired"
              : "Enterprise Web Portal requires an Enterprise Plan"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            {businessName ? (
              <>
                Your workspace <strong>{businessName}</strong> is currently on
                the <strong>{planCode}</strong> plan.{" "}
              </>
            ) : null}
            Upgrade to <strong>Storler Enterprise</strong> to unlock the
            multi-store Web Dashboard, Accounting, Procurement, Catalogues &amp;
            Quotations—or download the <strong>Storler Mobile App</strong> to
            operate your business on your current plan.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => recheckSubscription()}
              disabled={checking || switching}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5145CD] hover:bg-indigo-50 disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw
                size={13}
                className={checking || switching ? "animate-spin" : ""}
              />
              {checking || switching
                ? "Checking subscription…"
                : "Already upgraded? Refresh status"}
            </button>
          </div>
        </div>

        {/* Two Action Cards matching Enterprise Upgrade */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Card 1: Upgrade to Enterprise */}
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-gradient-to-br from-[#17152F] to-[#262052] p-6 text-white shadow-xl sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                <Crown size={14} />
                Recommended for Multi-Store Teams
              </div>
              <h2 className="mt-4 text-2xl font-extrabold">
                Upgrade to {entPlan?.name || "Storler Enterprise"}
              </h2>
              {entPlan?.priceNGN ? (
                <p className="mt-1 text-lg font-extrabold text-emerald-400">
                  ₦{Number(entPlan.priceNGN).toLocaleString()}
                  <span className="text-xs font-medium text-indigo-200">
                    /{String(entPlan.interval || "month").toLowerCase()}
                  </span>
                </p>
              ) : null}
              <p className="mt-2 text-xs leading-6 text-indigo-100 sm:text-sm">
                {entPlan?.description ||
                  "Unlock unlimited stores, warehouses, staff RBAC, Universal Pricing Engine, PDF Catalogues & Quotations, AI Product Studio, and the Enterprise Web Portal."}
              </p>

              <ul className="mt-5 space-y-2.5 text-xs text-indigo-100 sm:text-sm">
                {[
                  "Full Enterprise Web Dashboard for owners & admins",
                  "Universal Pricing Engine (custom lists, tiers, contracts & approvals)",
                  "Multi-store & multi-warehouse management with transfers",
                  "Double-entry Accounting, Procurement & AI Business Intelligence",
                  `Branded PDF Catalogues, Quotations & ${
                    entPlan?.limits?.aiEnhancementsPerMonth === -1
                      ? "Unlimited"
                      : entPlan?.limits?.aiEnhancementsPerMonth || 500
                  } AI Studio enhancements/mo`,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Link
                href={UPGRADE_URL}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-md transition hover:bg-emerald-400"
              >
                <Crown size={16} />
                Upgrade to Enterprise Plan
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Card 2: Download Mobile App (Live Links) */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <Smartphone size={14} />
                Included on Your {planCode} Plan
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-gray-900">
                Operate on the Storler Mobile App
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                All Free, Basic, and Pro plans run smoothly on the Storler
                Mobile App—including mobile POS checkout, QR verification,
                Bluetooth thermal printing, inventory, and reports.
              </p>

              <div className="mt-6 space-y-3">
                {renderDownloadBtn(
                  "Download Direct Android APK",
                  "Install directly on Android right now",
                  APP_DOWNLOADS.apk,
                  { primary: true, isApk: true }
                )}
                {renderDownloadBtn(
                  "Google Play Store",
                  "For Android phones & tablets",
                  APP_DOWNLOADS.googlePlay
                )}
                {renderDownloadBtn(
                  "Apple App Store",
                  "For iPhone & iPad",
                  APP_DOWNLOADS.appleStore
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
              <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
              <span>
                Your business data and transactions stay synced securely across
                devices.
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function UpgradePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F7FF]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#5145CD] border-t-transparent" />
        </div>
      }
    >
      <UpgradeContent />
    </Suspense>
  );
}
