"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  Store,
  Package,
  QrCode,
  ArrowLeft,
} from "lucide-react";
import { api } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/auth/login", { email, password });
      const { accessToken, activeBusiness, subscription, user } = res.data.data;

      localStorage.setItem("accessToken", accessToken);
      if (activeBusiness) {
        localStorage.setItem("activeBusinessId", activeBusiness._id);
      }
      if (subscription) {
        localStorage.setItem("storlerSubscription", JSON.stringify(subscription));
      }
      if (user) {
        localStorage.setItem(
          "storlerUserSummary",
          JSON.stringify({
            name: user.firstName || user.name || user.email,
            email: user.email,
            businessName: activeBusiness?.name || "",
          })
        );
      }

      const isEnterpriseActive = Boolean(
        subscription?.hasEnterpriseDashboard ||
          (subscription?.isActive &&
            String(subscription?.planCode || "").toUpperCase() === "ENTERPRISE")
      );

      if (isEnterpriseActive) {
        const enterpriseUrl =
          process.env.NEXT_PUBLIC_ENTERPRISE_URL || "http://localhost:3001";
        window.location.href = enterpriseUrl;
      } else {
        const planParam = encodeURIComponent(subscription?.planCode || "FREE");
        const statusParam = encodeURIComponent(subscription?.status || "ACTIVE");
        window.location.href = `/upgrade?plan=${planParam}&status=${statusParam}`;
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Unable to sign in. Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F7FF] lg:h-screen lg:overflow-hidden">
      <div className="grid min-h-screen lg:h-screen lg:grid-cols-[0.9fr_1.1fr]">
        {/* LEFT BRANDING PANEL — compact to fit 1 viewport */}
        <section className="relative hidden overflow-hidden bg-[#17152F] px-8 py-7 text-white lg:flex lg:flex-col lg:justify-between xl:px-12">
          <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-purple-500/20 blur-[90px]" />

          {/* Brand */}
          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5145CD]">
                <Sparkles size={18} />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                storler<span className="text-indigo-400">.</span>
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-200 transition hover:text-white"
            >
              <ArrowLeft size={14} />
              Back to site
            </Link>
          </div>

          {/* Center Pitch */}
          <div className="relative z-10 my-auto max-w-md py-4">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200">
              Welcome back
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight xl:text-4xl">
              Your business.
              <span className="block text-indigo-300">Under full control.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-300">
              Sign in to access your POS, QR-verified warehouse release, AI
              Product Studio, catalogues, quotations, and live analytics.
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  icon: QrCode,
                  text: "4-stage QR-verified sales, payment & stock release",
                },
                {
                  icon: Package,
                  text: "Real-time multi-store inventory & Bluetooth printing",
                },
                {
                  icon: BarChart3,
                  text: "AI Business Intelligence, Catalogues & Quotations",
                },
                {
                  icon: Store,
                  text: "Role-based team access across all branches",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-300">
                      <Icon size={16} />
                    </div>
                    <span className="text-xs font-medium text-gray-200 xl:text-sm">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="shrink-0 text-emerald-400" size={18} />
                <span className="text-xs font-medium text-gray-200">
                  Encrypted sessions, role permissions & full audit logs.
                </span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-gray-500">
            © {new Date().getFullYear()} Storler. All rights reserved.
          </p>
        </section>

        {/* RIGHT LOGIN FORM — centered, compact, 1 viewport */}
        <section className="flex items-center justify-center px-5 py-6 sm:px-8">
          <div className="w-full max-w-[400px]">
            {/* Mobile Brand */}
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5145CD] text-white">
                  <Sparkles size={18} />
                </div>
                <span className="text-xl font-extrabold text-[#172033]">
                  storler<span className="text-[#5145CD]">.</span>
                </span>
              </Link>
              <Link
                href="/"
                className="text-xs font-semibold text-gray-500 hover:text-[#5145CD]"
              >
                Home
              </Link>
            </div>

            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-lg shadow-indigo-100/40 sm:p-7">
              <div className="mb-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#5145CD]">
                  Workspace sign in
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#172033]">
                  Welcome back
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter your email and password to continue to Storler.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-bold text-gray-700"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3.5 text-sm text-[#172033] outline-none transition placeholder:text-gray-400 focus:border-[#5145CD] focus:ring-3 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-xs font-bold text-gray-700"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-10 text-sm text-[#172033] outline-none transition placeholder:text-gray-400 focus:border-[#5145CD] focus:ring-3 focus:ring-indigo-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#5145CD]"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#5145CD] px-4 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-[#4035B5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Signing in..." : "Sign in"}
                  {!loading && <ArrowRight size={16} />}
                </button>
              </form>

              <p className="mt-5 text-center text-xs text-gray-500">
                Don&apos;t have a Storler account?{" "}
                <Link
                  href="/signup"
                  className="font-bold text-[#5145CD] hover:underline"
                >
                  Create free account
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
