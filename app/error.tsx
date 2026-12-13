"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";
import { StorlerLogo } from "@/components/StorlerLogo";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-[#F7F7FF] px-5 py-16">
      <div className="max-w-md w-full rounded-2xl bg-white border border-indigo-100 shadow-sm p-8 text-center">
        <div className="flex justify-center mb-4">
          <StorlerLogo variant="icon" size={44} theme="light" />
        </div>
        <h1 className="text-xl font-extrabold text-[#172033]">Something went wrong</h1>
        <p className="mt-2 text-sm text-gray-600">
          We ran into an unexpected error loading this page. Please try again.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white hover:bg-[#4035B5] cursor-pointer"
          >
            <RefreshCw size={14} /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Home size={14} /> Home
          </Link>
        </div>
      </div>
    </main>
  );
}
