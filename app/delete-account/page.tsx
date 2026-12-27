"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ShieldAlert,
  CheckCircle2,
  Trash2,
  Lock,
  FileText,
  Clock,
  Mail,
  Search,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { api } from "@/lib/api";

interface RetentionPolicy {
  financialRetentionYears: number;
  auditRetentionYears: number;
  processingWindowDays: number;
  verificationTokenTtlHours: number;
  legalApprovalConfirmed: boolean;
  supportEmail: string;
  categories?: {
    deleted: string[];
    anonymized: string[];
    retained: Array<{
      category: string;
      reason: string;
      retentionPeriod: string;
    }>;
  };
}

const DEFAULT_POLICY: RetentionPolicy = {
  financialRetentionYears: 6,
  auditRetentionYears: 3,
  processingWindowDays: 7,
  verificationTokenTtlHours: 24,
  legalApprovalConfirmed: false,
  supportEmail: "support@storler.com",
  categories: {
    deleted: [
      "Personal profile details (name, phone number, email address)",
      "Authentication credentials, passwords, refresh tokens, and 2FA secrets",
      "Push notification tokens, registered devices, and personal notification preferences",
      "Personal in-app notification inbox items",
    ],
    anonymized: [
      "Historical sales, receipts, and inventory movement actor references (replaced with an anonymized Deleted User reference without altering financial figures)",
      "Business membership records (marked inactive while preserving tenant operational history)",
      "Support ticket assignee references",
    ],
    retained: [
      {
        category: "Financial, Tax & Accounting Records",
        reason: "Statutory tax, accounting, and commercial record-keeping obligations",
        retentionPeriod: "6 years (configurable platform retention policy)",
      },
      {
        category: "Subscription & Payment Evidence",
        reason: "Billing reconciliation, dispute defense, and fraud prevention",
        retentionPeriod: "6 years (configurable platform retention policy)",
      },
      {
        category: "Minimal Deletion Compliance Audit Log",
        reason: "Proof of completed deletion request without storing deleted personal data",
        retentionPeriod: "3 years (configurable platform retention policy)",
      },
    ],
  },
};

export default function DeleteAccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F8FC] flex items-center justify-center text-sm text-gray-500">
          Loading account deletion portal…
        </div>
      }
    >
      <DeleteAccountContent />
    </Suspense>
  );
}

function DeleteAccountContent() {
  const searchParams = useSearchParams();
  const verifyToken = searchParams.get("verify");
  const verifyRef = searchParams.get("ref");

  const [policy, setPolicy] = useState<RetentionPolicy>(DEFAULT_POLICY);
  const [activeTab, setActiveTab] = useState<"request" | "status">("request");

  // Request form state
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [accountType, setAccountType] = useState<"BUSINESS_OWNER" | "STAFF" | "INDIVIDUAL">("BUSINESS_OWNER");
  const [reason, setReason] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    reference: string;
    status: string;
    message: string;
    processingWindowDays?: number;
  } | null>(null);

  // Verification banner state
  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<{
    ok: boolean;
    reference?: string;
    status?: string;
    message: string;
  } | null>(null);

  // Status lookup state
  const [lookupRef, setLookupRef] = useState(verifyRef || "");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupData, setLookupData] = useState<any>(null);

  useEffect(() => {
    api
      .get("/v1/account-deletion/policy")
      .then((res) => {
        if (res.data?.data) setPolicy(res.data.data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!verifyToken) return;
    let active = true;
    setVerifying(true);
    api
      .post("/v1/account-deletion/verify", {
        token: verifyToken,
        reference: verifyRef || undefined,
      })
      .then((res) => {
        if (!active) return;
        const d = res.data?.data;
        setVerifyResult({
          ok: true,
          reference: d?.reference,
          status: d?.status,
          message:
            d?.message ||
            "Your identity has been verified and your account deletion request is now queued for processing.",
        });
      })
      .catch((err) => {
        if (!active) return;
        setVerifyResult({
          ok: false,
          message:
            err?.response?.data?.message ||
            "This verification link is invalid or has expired. Please submit a new deletion request.",
        });
      })
      .finally(() => {
        if (active) setVerifying(false);
      });

    return () => {
      active = false;
    };
  }, [verifyToken, verifyRef]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid registered email address.");
      return;
    }
    if (fullName.trim().length < 2) {
      setFormError("Please enter your full name for identity verification.");
      return;
    }
    if (!consentConfirmed) {
      setFormError(
        "Please check the confirmation box to acknowledge the account deletion terms.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/v1/account-deletion/request", {
        email: email.trim(),
        fullName: fullName.trim(),
        accountType,
        reason: reason.trim() || undefined,
        consentConfirmed: true,
      });
      setSubmittedResult(res.data?.data);
    } catch (err: any) {
      setFormError(
        err?.response?.data?.message ||
          "Unable to submit your request right now. Please try again shortly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupData(null);

    if (!lookupRef.trim() || !lookupEmail.trim()) {
      setLookupError("Please enter both your request reference and registered email address.");
      return;
    }

    setLookingUp(true);
    try {
      const res = await api.get(
        `/v1/account-deletion/status/${encodeURIComponent(lookupRef.trim().toUpperCase())}`,
        { params: { email: lookupEmail.trim() } },
      );
      setLookupData(res.data?.data || null);
    } catch (err: any) {
      setLookupError(
        err?.response?.data?.message ||
          "No deletion request matched that reference and email address.",
      );
    } finally {
      setLookingUp(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F8FC] px-4 py-12 text-[#17152F] sm:px-6 md:py-16">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Hero Header */}
        <section className="rounded-3xl bg-gradient-to-br from-[#17152F] via-[#1E1B4B] to-[#312E81] p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
              <ShieldAlert size={14} /> Privacy &amp; Data Rights
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-indigo-200">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <Link href="/privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-white transition">
                Contact Support
              </Link>
            </div>
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Delete Your Storler Account
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-indigo-100/90 sm:text-base">
            We respect your privacy and give you control over your personal information. You can
            request the permanent deletion of your Storler account and associated personal data
            using this page — without needing to install or open the mobile application.
          </p>
        </section>

        {/* Automatic Email Verification Status Banner */}
        {(verifying || verifyResult) && (
          <section
            className={`rounded-2xl border p-6 shadow-sm ${
              verifying
                ? "border-indigo-200 bg-indigo-50 text-indigo-900"
                : verifyResult?.ok
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {verifying ? (
              <div className="flex items-center gap-3 text-sm font-semibold">
                <RefreshCw size={18} className="animate-spin text-[#5145CD]" />
                Verifying your account deletion request…
              </div>
            ) : verifyResult?.ok ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-emerald-600" />
                <div>
                  <h2 className="text-base font-extrabold">Identity Verified</h2>
                  <p className="mt-1 text-sm">{verifyResult.message}</p>
                  {verifyResult.reference && (
                    <p className="mt-2 inline-block rounded-lg bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-800 border border-emerald-200">
                      Reference: {verifyResult.reference} · Status: {verifyResult.status}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <AlertTriangle size={22} className="mt-0.5 shrink-0 text-red-600" />
                <div>
                  <h2 className="text-base font-extrabold">Verification Failed</h2>
                  <p className="mt-1 text-sm">{verifyResult?.message}</p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Main 2-Column Layout: Form / Tracker + Security & How It Works */}
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Left Card: Request Form or Status Tracker */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex rounded-xl border border-gray-200 bg-gray-50 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("request")}
                className={`flex-1 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  activeTab === "request"
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Request Account Deletion
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("status")}
                className={`flex-1 rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  activeTab === "status"
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Track Request Status
              </button>
            </div>

            {activeTab === "request" ? (
              submittedResult ? (
                <div className="space-y-5 py-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={30} />
                  </div>
                  <div>
                    <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#5145CD]">
                      Verification Required
                    </span>
                    <h2 className="mt-2 text-2xl font-black text-gray-900">
                      Deletion Request Submitted
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {submittedResult.message}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5145CD]">
                      Your Request Reference
                    </div>
                    <div className="mt-1 font-mono text-xl font-black text-gray-900">
                      {submittedResult.reference}
                    </div>
                    <p className="mt-1 text-xs text-gray-600">
                      Save this reference to track your request status or contact Storler Support.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-xs leading-6 text-gray-700 space-y-1.5">
                    <p className="font-bold text-gray-900">What happens next?</p>
                    <p>
                      1. Check your email inbox for a secure verification link (valid for{" "}
                      {policy.verificationTokenTtlHours} hours).
                    </p>
                    <p>
                      2. Once verified, Storler reviews multi-tenant business ownership and active
                      subscriptions, then processes your deletion within{" "}
                      <strong>{policy.processingWindowDays} business days</strong>.
                    </p>
                    <p>
                      3. You will receive email updates when processing starts and when deletion is
                      complete.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLookupRef(submittedResult.reference);
                        setLookupEmail(email);
                        setActiveTab("status");
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#4035B5] cursor-pointer"
                    >
                      Track This Request <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedResult(null);
                        setEmail("");
                        setFullName("");
                        setReason("");
                        setConsentConfirmed(false);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-gray-900">
                      Account Deletion Request Form
                    </h2>
                    <p className="mt-1 text-xs text-gray-600">
                      Accounts are never deleted immediately from a public form. We will send a
                      secure verification link to your registered email address first.
                    </p>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                    >
                      {formError}
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Registered Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#5145CD] focus:ring-2 focus:ring-[#5145CD]/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name as registered"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#5145CD] focus:ring-2 focus:ring-[#5145CD]/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Account Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value as any)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#5145CD] focus:ring-2 focus:ring-[#5145CD]/15"
                    >
                      <option value="BUSINESS_OWNER">Business Owner</option>
                      <option value="STAFF">Staff Member</option>
                      <option value="INDIVIDUAL">Individual User</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Reason for Deletion <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Help us improve Storler (optional)"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#5145CD] focus:ring-2 focus:ring-[#5145CD]/15"
                    />
                  </div>

                  <label className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs text-gray-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentConfirmed}
                      onChange={(e) => setConsentConfirmed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#5145CD] focus:ring-[#5145CD]"
                    />
                    <span className="leading-5">
                      I understand that requesting account deletion may permanently remove my
                      account and associated personal information, subject to applicable legal
                      retention requirements.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Trash2 size={16} />
                    {submitting ? "Submitting Request…" : "Submit Deletion Request"}
                  </button>
                </form>
              )
            ) : (
              <div className="space-y-5">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    Check Deletion Request Status
                  </h2>
                  <p className="mt-1 text-xs text-gray-600">
                    Enter your deletion request reference and registered email address to view its
                    current verification and processing status.
                  </p>
                </div>

                {lookupError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                    {lookupError}
                  </div>
                )}

                <form onSubmit={handleLookup} className="space-y-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-700">
                      Request Reference
                    </label>
                    <input
                      type="text"
                      required
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value.toUpperCase())}
                      placeholder="DEL-20261227-XXXXXX"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 font-mono text-sm uppercase text-gray-900 outline-none focus:border-[#5145CD]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-700">
                      Registered Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={lookupEmail}
                      onChange={(e) => setLookupEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#5145CD]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={lookingUp}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#4035B5] disabled:opacity-60 cursor-pointer"
                  >
                    <Search size={15} />
                    {lookingUp ? "Checking Status…" : "Check Status"}
                  </button>
                </form>

                {lookupData && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-extrabold text-gray-900">
                        {lookupData.reference}
                      </span>
                      <span className="rounded-full bg-[#5145CD] px-3 py-0.5 text-[11px] font-bold text-white">
                        {lookupData.status}
                      </span>
                    </div>
                    <div className="text-gray-600">
                      Requested: {new Date(lookupData.requestedAt).toLocaleString()}
                    </div>
                    {lookupData.verifiedAt && (
                      <div className="text-emerald-700 font-semibold">
                        Verified: {new Date(lookupData.verifiedAt).toLocaleString()}
                      </div>
                    )}
                    {lookupData.completedAt && (
                      <div className="text-emerald-700 font-bold">
                        Completed: {new Date(lookupData.completedAt).toLocaleString()}
                      </div>
                    )}
                    {lookupData.rejectionReason && (
                      <div className="rounded-lg bg-red-50 border border-red-200 p-2.5 text-red-700">
                        <strong>Reason:</strong> {lookupData.rejectionReason}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar: Important Notes & Support */}
          <aside className="space-y-5">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-gray-900">
                <Clock size={18} className="text-[#5145CD]" />
                Processing Timeline
              </div>
              <p className="text-xs leading-6 text-gray-600">
                Verified account deletion requests are processed within{" "}
                <strong>{policy.processingWindowDays} business days</strong>. You can also submit or
                cancel a pending request directly inside the Storler Mobile App under{" "}
                <strong>Profile → Account Settings → Delete Account</strong>.
              </p>
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-amber-900">
                <AlertTriangle size={18} className="text-amber-600" />
                Active Subscriptions
              </div>
              <p className="text-xs leading-6 text-amber-900/90">
                Deleting your Storler account does <strong>not</strong> automatically cancel a
                subscription billed through Google Play or the Apple App Store. Please cancel
                auto-renewal in <strong>Google Play → Payments &amp; subscriptions</strong> or{" "}
                <strong>Apple ID → Subscriptions</strong> to avoid future store charges.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-gray-900">
                <Mail size={18} className="text-emerald-600" />
                Need Help?
              </div>
              <p className="text-xs leading-6 text-gray-600">
                For questions about data deletion, business ownership transfers, or privacy rights,
                contact Storler Support at{" "}
                <a
                  href={`mailto:${policy.supportEmail}`}
                  className="font-bold text-[#5145CD] hover:underline"
                >
                  {policy.supportEmail}
                </a>{" "}
                or visit our{" "}
                <Link href="/contact" className="font-bold text-[#5145CD] hover:underline">
                  Contact Page
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>

        {/* Data Deletion & Retention Policy */}
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 space-y-8">
          <div className="border-b border-gray-100 pb-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#5145CD]">
              Data Deletion &amp; Retention Policy
            </span>
            <h2 className="mt-2 text-2xl font-black text-gray-900">
              How Storler Handles Your Data Upon Deletion
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Storler is a multi-tenant business management platform. Deleting a personal user
              account permanently removes personal credentials and identifiers while protecting
              shared business workspaces and fulfilling legal record-keeping obligations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Permanently Deleted */}
            <div className="rounded-2xl border border-red-100 bg-red-50/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-red-900">
                <Trash2 size={17} className="text-red-600" />
                1. Permanently Deleted
              </div>
              <ul className="space-y-2 text-xs leading-5 text-gray-700 list-disc pl-4">
                {(policy.categories?.deleted || DEFAULT_POLICY.categories!.deleted).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Anonymized */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-950">
                <Lock size={17} className="text-[#5145CD]" />
                2. Anonymized Records
              </div>
              <ul className="space-y-2 text-xs leading-5 text-gray-700 list-disc pl-4">
                {(policy.categories?.anonymized || DEFAULT_POLICY.categories!.anonymized).map(
                  (item) => (
                    <li key={item}>{item}</li>
                  ),
                )}
              </ul>
            </div>

            {/* Legally Retained */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-950">
                <FileText size={17} className="text-emerald-600" />
                3. Retained Under Law
              </div>
              <div className="space-y-3 text-xs leading-5 text-gray-700">
                {(policy.categories?.retained || DEFAULT_POLICY.categories!.retained).map((item) => (
                  <div key={item.category}>
                    <div className="font-bold text-gray-900">{item.category}</div>
                    <div>{item.reason}</div>
                    <div className="mt-0.5 font-semibold text-emerald-800">
                      Retention: {item.retentionPeriod}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-5 text-xs text-gray-600">
            <p>
              Read our full{" "}
              <Link href="/privacy" className="font-bold text-[#5145CD] hover:underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-bold text-[#5145CD] hover:underline">
                Terms of Service
              </Link>
              .
            </p>
            <p className="text-gray-500">
              Retention periods reflect Storler&apos;s configurable platform retention settings and
              applicable tax/commercial regulations.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
