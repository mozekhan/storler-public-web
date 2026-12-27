"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { StorlerLogo } from "@/components/StorlerLogo";
import PasswordInput from "@/components/PasswordInput";
import {
  CANONICAL_PLANS,
  BillingPeriodCode,
  calculatePlanBillingOption,
  formatMoneyAmount,
} from "@/lib/plans-data";
import {
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  User,
  Store,
  MapPin,
  Mail,
  Phone,
  Lock,
  Building2,
  ShieldCheck,
  Download,
  Play,
  Smartphone,
  Package,
  BarChart3,
} from "lucide-react";
import { api } from "@/lib/api";
import { APP_DOWNLOADS } from "@/lib/app-downloads";

const STEPS = [
  { title: "Account", icon: User },
  { title: "Business", icon: Building2 },
  { title: "Store", icon: Store },
];

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7FF]" />}>
      <SignupContent />
    </Suspense>
  );
}

function SignupContent() {
  const searchParams = useSearchParams();
  const requestedPlanCode = (searchParams.get("plan") || "").toUpperCase();
  const requestedPeriodRaw = (searchParams.get("period") || "MONTHLY").toUpperCase();
  const validPeriods: BillingPeriodCode[] = ["MONTHLY", "QUARTERLY", "SEMI_ANNUAL", "YEARLY"];
  const selectedPeriod: BillingPeriodCode = validPeriods.includes(
    requestedPeriodRaw as BillingPeriodCode,
  )
    ? (requestedPeriodRaw as BillingPeriodCode)
    : "MONTHLY";
  const selectedPlanObj =
    CANONICAL_PLANS.find((p) => p.code === requestedPlanCode && p.code !== "FREE") || null;
  const selectedBillingQuote = selectedPlanObj
    ? calculatePlanBillingOption(selectedPlanObj, selectedPeriod, "NGN")
    : null;

  useEffect(() => {
    if (selectedPlanObj && selectedBillingQuote) {
      try {
        localStorage.setItem(
          "storlerPendingPlanSelection",
          JSON.stringify({
            planCode: selectedPlanObj.code,
            billingPeriod: selectedBillingQuote.billingPeriod,
            totalAmountNGN: selectedBillingQuote.totalAmount,
          }),
        );
      } catch {
        // ignore storage errors
      }
    }
  }, [selectedPlanObj, selectedBillingQuote]);

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [account, setAccount] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [business, setBusiness] = useState({
    name: "",
    category: "retail",
    currency: "NGN",
  });

  const [store, setStore] = useState({
    name: "",
    code: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    state: "",
    country: "Nigeria",
  });

  const updateAccount = (field: string, value: string) =>
    setAccount((prev) => ({ ...prev, [field]: value }));

  const updateBusiness = (field: string, value: string) =>
    setBusiness((prev) => ({ ...prev, [field]: value }));

  const updateStore = (field: string, value: string) =>
    setStore((prev) => ({ ...prev, [field]: value }));

  const next = () => {
    setError(null);

    if (step === 0) {
      if (
        !account.firstName.trim() ||
        !account.lastName.trim() ||
        !account.email.trim() ||
        !account.password ||
        !account.confirmPassword
      ) {
        setError("Please complete all required account fields.");
        return;
      }
      if (account.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }
      if (account.password !== account.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (!acceptedTerms) {
        setError("Please accept the Terms of Service and Privacy Policy to continue.");
        return;
      }
    }

    if (step === 1 && !business.name.trim()) {
      setError("Please enter your business name.");
      return;
    }

    if (step === 2) {
      submit();
      return;
    }

    setStep((prev) => prev + 1);
  };

  const submit = async () => {
    setLoading(true);
    setError(null);

    try {
      const regRes = await api.post("/auth/register", {
        firstName: account.firstName,
        lastName: account.lastName,
        email: account.email,
        phone: account.phone,
        password: account.password,
        acceptedTerms: true,
        acceptedPrivacy: true,
      });

      const { accessToken } = regRes.data.data;
      localStorage.setItem("accessToken", accessToken);

      const bizRes = await api.post(
        "/businesses",
        {
          name: business.name,
          category: business.category,
          currency: business.currency,
        },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // Backend returns { business, membership, subscription }
      const biz = bizRes.data?.data?.business || bizRes.data?.data;
      if (!biz?._id) {
        throw new Error("Business creation succeeded but no business ID was returned.");
      }
      localStorage.setItem("activeBusinessId", biz._id);

      await api.post(
        `/businesses/${biz._id}/stores`,
        {
          name: store.name || "Main Store",
          code: store.code || "MAIN",
          phone: store.phone,
          email: store.email,
          address: {
            street: store.street,
            city: store.city,
            state: store.state,
            country: store.country,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "x-business-id": biz._id,
          },
        }
      );

      // Mark onboarding completed on both User & Business so mobile login goes straight to Dashboard
      await api
        .post(
          `/businesses/${biz._id}/complete-onboarding`,
          {},
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "x-business-id": biz._id,
            },
          }
        )
        .catch(() => {});

      setDone(true);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // SUCCESS SCREEN (fits 1 viewport)
  // ========================================
  if (done) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F7FF] px-4 py-6 lg:h-screen lg:overflow-hidden">
        <div className="w-full max-w-md rounded-2xl border border-gray-200/80 bg-white p-6 text-center shadow-xl shadow-indigo-100/50">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={32} />
          </div>

          <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Workspace Ready
          </span>

          <h1 className="mt-2.5 text-2xl font-extrabold text-[#172033]">
            Welcome to Storler!
          </h1>

          <p className="mt-2 text-xs leading-5 text-gray-500">
            <strong className="text-[#172033]">{business.name}</strong> is live
            and ready for sales, inventory, and team management.
          </p>

          <div className="mt-4 rounded-xl bg-[#F7F7FF] p-3.5 text-left">
            <div className="flex flex-wrap gap-2 text-xs text-gray-600">
              {["Account created", "Business registered", "First store ready"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 font-medium"
                  >
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={APP_DOWNLOADS.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#172033] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-gray-800"
            >
              <Play size={14} fill="white" />
              Google Play
            </a>
            <a
              href={APP_DOWNLOADS.appleStore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#172033] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-gray-800"
            >
              <Smartphone size={14} />
              App Store
            </a>
          </div>

          <a
            href={APP_DOWNLOADS.apk}
            download
            className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/50 py-2 text-xs font-bold text-[#5145CD] transition hover:bg-indigo-50"
          >
            <Download size={14} />
            Download Android APK directly
          </a>

          <a
            href={process.env.NEXT_PUBLIC_ENTERPRISE_URL || "http://localhost:3001"}
            className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#5145CD] px-4 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-[#4035B5]"
          >
            Open Dashboard
            <ArrowRight size={16} />
          </a>

          <p className="mt-3 text-[11px] text-gray-400">
            Registered as {account.email}
          </p>
        </div>
      </main>
    );
  }

  // ========================================
  // MAIN SIGNUP PAGE — 1 viewport desktop fit
  // ========================================
  return (
    <main className="min-h-screen bg-[#F7F7FF] lg:h-screen lg:overflow-hidden">
      <div className="grid min-h-screen lg:h-screen lg:grid-cols-[0.82fr_1.18fr]">
        {/* LEFT BRANDING PANEL — compact */}
        <aside className="relative hidden overflow-hidden bg-[#17152F] px-8 py-7 text-white lg:flex lg:flex-col lg:justify-between xl:px-11">
          <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-purple-500/20 blur-[90px]" />

          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <StorlerLogo variant="icon" size={38} showWordmark theme="dark" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-200 transition hover:text-white"
            >
              <ArrowLeft size={14} />
              Back
            </Link>
          </div>

          <div className="relative z-10 my-auto max-w-md py-4">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200">
              Free forever plan
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight xl:text-[34px]">
              Build a smarter way to run your business.
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-300">
              Set up your account, business profile, and first store in under 2
              minutes. No credit card required.
            </p>

            <div className="mt-6 space-y-3.5">
              {[
                {
                  icon: BarChart3,
                  title: "Real-time POS & AI BI",
                  text: "Live sales, margins, and AI insights grounded in your data.",
                },
                {
                  icon: Package,
                  title: "Multi-store & QR control",
                  text: "Verify payments and stock releases with signed QR receipts.",
                },
                {
                  icon: ShieldCheck,
                  title: "Studio, Catalogues & Quotes",
                  text: "AI product photos, PDF catalogues, and 1-click quote conversion.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-300">
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white xl:text-sm">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-gray-400">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-gray-500">
            © {new Date().getFullYear()} Storler. All rights reserved.
          </p>
        </aside>

        {/* RIGHT SIGNUP FORM — compact, fits 1 viewport */}
        <section className="flex items-center justify-center px-4 py-5 sm:px-8">
          <div className="w-full max-w-[540px]">
            {/* Mobile Brand */}
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center">
                <StorlerLogo variant="icon" size={34} showWordmark theme="light" />
              </Link>
              <Link
                href="/login"
                className="text-xs font-bold text-[#5145CD] hover:underline"
              >
                Sign in
              </Link>
            </div>

            {/* Compact Header + Inline Stepper */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#172033] sm:text-2xl">
                  Create your Storler account
                </h2>
                <p className="text-xs text-gray-500">
                  Step {step + 1} of 3 —{" "}
                  {step === 0
                    ? "Your personal account"
                    : step === 1
                    ? "Business details"
                    : "First store location"}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {STEPS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        i < step
                          ? "bg-emerald-100 text-emerald-700"
                          : i === step
                          ? "bg-[#5145CD] text-white"
                          : "bg-gray-200/70 text-gray-500"
                      }`}
                    >
                      {i < step ? <Check size={12} /> : <Icon size={12} />}
                      <span className="hidden sm:inline">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Plan & Billing Period Banner (when arriving from /pricing) */}
            {selectedPlanObj && selectedBillingQuote && (
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 text-xs">
                <div>
                  <span className="font-extrabold text-[#5145CD]">
                    Selected: {selectedPlanObj.shortName} ({selectedBillingQuote.label}
                    {selectedBillingQuote.discountPercent > 0
                      ? ` · Save ${selectedBillingQuote.discountPercent}%`
                      : ""}
                    )
                  </span>
                  <div className="text-[11px] text-gray-600">
                    {formatMoneyAmount(selectedBillingQuote.totalAmount, "NGN")} total (
                    {formatMoneyAmount(selectedBillingQuote.equivalentMonthlyPrice, "NGN")}/month)
                  </div>
                </div>
                <Link
                  href="/pricing"
                  className="font-bold text-[#5145CD] hover:underline"
                >
                  Change
                </Link>
              </div>
            )}

            {/* FORM CARD */}
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-lg shadow-indigo-100/40 sm:p-6">
              {error && (
                <div
                  role="alert"
                  className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              {/* STEP 1: ACCOUNT */}
              {step === 0 && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="First name" required icon={User}>
                      <input
                        autoComplete="given-name"
                        required
                        value={account.firstName}
                        onChange={(e) => updateAccount("firstName", e.target.value)}
                        placeholder="e.g. Chinedu"
                        className="auth-input-icon"
                      />
                    </Field>

                    <Field label="Last name" required icon={User}>
                      <input
                        autoComplete="family-name"
                        required
                        value={account.lastName}
                        onChange={(e) => updateAccount("lastName", e.target.value)}
                        placeholder="e.g. Okafor"
                        className="auth-input-icon"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Email address" required icon={Mail}>
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        value={account.email}
                        onChange={(e) => updateAccount("email", e.target.value)}
                        placeholder="you@company.com"
                        className="auth-input-icon"
                      />
                    </Field>

                    <Field label="Phone number" icon={Phone}>
                      <input
                        type="tel"
                        autoComplete="tel"
                        value={account.phone}
                        onChange={(e) => updateAccount("phone", e.target.value)}
                        placeholder="+234 801 234 5678"
                        className="auth-input-icon"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Password" required>
                      <PasswordInput
                        autoComplete="new-password"
                        required
                        value={account.password}
                        onChange={(e) => updateAccount("password", e.target.value)}
                        placeholder="Min. 8 characters"
                        leftIcon={<Lock size={15} />}
                        iconSize={15}
                        className="auth-input-icon"
                      />
                    </Field>

                    <Field label="Confirm password" required>
                      <PasswordInput
                        autoComplete="new-password"
                        required
                        value={account.confirmPassword}
                        onChange={(e) =>
                          updateAccount("confirmPassword", e.target.value)
                        }
                        placeholder="Re-enter password"
                        leftIcon={<Lock size={15} />}
                        iconSize={15}
                        className="auth-input-icon"
                      />
                    </Field>
                  </div>

                  <label className="mt-2 flex items-start gap-2.5 rounded-xl border border-gray-200/80 bg-[#F7F7FF]/60 p-3 text-xs text-gray-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        if (e.target.checked && error) setError(null);
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#5145CD] focus:ring-[#5145CD]"
                    />
                    <span className="leading-5">
                      I agree to Storler&apos;s{" "}
                      <Link
                        href="/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#5145CD] underline hover:text-[#4035B5]"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#5145CD] underline hover:text-[#4035B5]"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                </div>
              )}

              {/* STEP 2: BUSINESS */}
              {step === 1 && (
                <div className="space-y-3.5">
                  <Field label="Business name" required icon={Store}>
                    <input
                      required
                      value={business.name}
                      onChange={(e) => updateBusiness("name", e.target.value)}
                      placeholder="e.g. PrimeMart Superstore"
                      className="auth-input-icon"
                    />
                  </Field>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Business category" required icon={Building2}>
                      <select
                        value={business.category}
                        onChange={(e) =>
                          updateBusiness("category", e.target.value)
                        }
                        className="auth-input-icon"
                      >
                        <option value="retail">Retail Shop</option>
                        <option value="supermarket">Supermarket</option>
                        <option value="wholesale">Wholesale</option>
                        <option value="pharmacy">Pharmacy & Healthcare</option>
                        <option value="fashion">Fashion & Lifestyle</option>
                        <option value="electronics">Electronics</option>
                        <option value="distributor">Distributor</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>

                    <Field label="Currency" required icon={Building2}>
                      <select
                        value={business.currency}
                        onChange={(e) =>
                          updateBusiness("currency", e.target.value)
                        }
                        className="auth-input-icon"
                      >
                        <option value="NGN">Nigerian Naira (₦)</option>
                        <option value="USD">US Dollar ($)</option>
                        <option value="GBP">British Pound (£)</option>
                        <option value="EUR">Euro (€)</option>
                        <option value="KES">Kenyan Shilling (KSh)</option>
                        <option value="GHS">Ghanaian Cedi (₵)</option>
                      </select>
                    </Field>
                  </div>

                  <div className="rounded-lg bg-indigo-50/70 px-3.5 py-2.5 text-xs text-gray-600">
                    You can customize logos, brand colours, tax rates, and add
                    more branches anytime in settings.
                  </div>
                </div>
              )}

              {/* STEP 3: STORE */}
              {step === 2 && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Store name" required icon={Store}>
                      <input
                        value={store.name}
                        onChange={(e) => updateStore("name", e.target.value)}
                        placeholder="Main Store"
                        className="auth-input-icon"
                      />
                    </Field>

                    <Field label="Store code" icon={Building2}>
                      <input
                        value={store.code}
                        onChange={(e) =>
                          updateStore("code", e.target.value.toUpperCase())
                        }
                        placeholder="MAIN"
                        className="auth-input-icon uppercase"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Store phone" icon={Phone}>
                      <input
                        type="tel"
                        value={store.phone}
                        onChange={(e) => updateStore("phone", e.target.value)}
                        placeholder="+234 801 234 5678"
                        className="auth-input-icon"
                      />
                    </Field>

                    <Field label="Store email" icon={Mail}>
                      <input
                        type="email"
                        value={store.email}
                        onChange={(e) => updateStore("email", e.target.value)}
                        placeholder="store@company.com"
                        className="auth-input-icon"
                      />
                    </Field>
                  </div>

                  <Field label="Street address" icon={MapPin}>
                    <input
                      value={store.street}
                      onChange={(e) => updateStore("street", e.target.value)}
                      placeholder="14 Admiralty Way, Lekki"
                      className="auth-input-icon"
                    />
                  </Field>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field label="City">
                      <input
                        value={store.city}
                        onChange={(e) => updateStore("city", e.target.value)}
                        placeholder="Lagos"
                        className="auth-input-plain"
                      />
                    </Field>

                    <Field label="State">
                      <input
                        value={store.state}
                        onChange={(e) => updateStore("state", e.target.value)}
                        placeholder="Lagos"
                        className="auth-input-plain"
                      />
                    </Field>

                    <Field label="Country">
                      <input
                        value={store.country}
                        onChange={(e) => updateStore("country", e.target.value)}
                        placeholder="Nigeria"
                        className="auth-input-plain"
                      />
                    </Field>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep((prev) => prev - 1);
                    }}
                    disabled={loading}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-gray-200 px-4 text-xs font-bold text-gray-700 transition hover:border-[#5145CD] hover:text-[#5145CD] disabled:opacity-50"
                  >
                    <ArrowLeft size={15} />
                    Back
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="text-xs font-semibold text-gray-500 transition hover:text-[#5145CD]"
                  >
                    Already have an account?{" "}
                    <span className="font-bold text-[#5145CD]">Sign in</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={next}
                  disabled={loading}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#5145CD] px-5 text-xs font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-[#4035B5] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                >
                  {loading
                    ? "Creating..."
                    : step === 2
                    ? "Create my business"
                    : "Continue"}
                  {!loading && <ArrowRight size={15} />}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* INPUT STYLES — generous left padding when icon is present so placeholders never overlap */}
      <style jsx global>{`
        .auth-input-icon,
        .auth-input-plain {
          width: 100%;
          height: 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          background: #ffffff;
          font-size: 13.5px;
          color: #172033;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .auth-input-icon {
          padding: 0 12px 0 38px;
        }
        .auth-input-plain {
          padding: 0 12px;
        }
        .auth-input-icon::placeholder,
        .auth-input-plain::placeholder {
          color: #9ca3af;
          opacity: 1;
        }
        .auth-input-icon:focus,
        .auth-input-plain:focus {
          border-color: #5145cd;
          box-shadow: 0 0 0 3px rgba(81, 69, 205, 0.12);
        }
      `}</style>
    </main>
  );
}

function Field({
  label,
  children,
  required = false,
  icon: Icon,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  icon?: any;
}) {
  return (
    <div className="w-full">
      <label className="mb-1 block text-xs font-bold text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400"
          />
        )}
        {children}
      </div>
    </div>
  );
}
