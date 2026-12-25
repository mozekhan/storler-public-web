"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  MailCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  ArrowRight,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { StorlerLogo } from "@/components/StorlerLogo";
import { api } from "@/lib/api";

type VerifyState = "ready" | "verifying" | "success" | "expired" | "invalid";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = (searchParams.get("token") || "").trim();

  const [state, setState] = useState<VerifyState>(token ? "ready" : "invalid");
  const [message, setMessage] = useState<string>(
    token
      ? "Click the button below to confirm and verify your Storler email address."
      : "No verification token was found in this link."
  );
  const [verifiedEmail, setVerifiedEmail] = useState<string>("");

  const handleConfirmVerify = async () => {
    if (!token) {
      setState("invalid");
      return;
    }
    setState("verifying");
    try {
      const res = await api.post("/auth/verify-email", { token });
      const email = res.data?.data?.email || "";
      setVerifiedEmail(email);
      setMessage(
        res.data?.message || "Your email address has been verified successfully."
      );
      setState("success");
    } catch (err: any) {
      const code = err?.response?.data?.code;
      const msg =
        err?.response?.data?.message ||
        "We could not verify this link. It may have expired or already been used.";
      setMessage(msg);
      setState(code === "VERIFICATION_TOKEN_EXPIRED" ? "expired" : "invalid");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl border border-slate-100">
        <div className="flex justify-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <StorlerLogo variant="symbol" size={38} />
          </Link>
        </div>

        {state === "ready" && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <MailCheck className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Confirm Your Email Address
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {message}
            </p>
            <button
              type="button"
              onClick={handleConfirmVerify}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              Confirm &amp; Verify Email
            </button>
            <p className="mt-4 text-xs text-slate-400">
              For your security, Storler requires an explicit confirmation click
              so automated email scanners cannot consume your verification link.
            </p>
          </div>
        )}

        {state === "verifying" && (
          <div className="text-center py-4">
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-indigo-600" />
            <h1 className="mt-4 text-lg font-bold text-slate-900">
              Verifying your email…
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Please hold on while we confirm your link.
            </p>
          </div>
        )}

        {state === "success" && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Email Verified!
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {message}
            </p>
            {verifiedEmail && (
              <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-medium text-emerald-800">
                Verified address: {verifiedEmail}
              </div>
            )}
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/login"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Continue to Sign In <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="storler://"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                <Smartphone className="h-4 w-4" /> Open Storler Mobile App
              </a>
            </div>
          </div>
        )}

        {(state === "expired" || state === "invalid") && (
          <div className="text-center">
            <div
              className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                state === "expired"
                  ? "bg-amber-50 text-amber-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {state === "expired" ? (
                <AlertTriangle className="h-7 w-7" />
              ) : (
                <XCircle className="h-7 w-7" />
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              {state === "expired"
                ? "Verification Link Expired"
                : "Invalid Verification Link"}
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {message}
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/login"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Sign In to Request New Link <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="text-xs font-medium text-slate-500 hover:text-slate-700 py-1"
              >
                Return to Storler Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
