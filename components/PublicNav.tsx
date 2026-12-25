"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Download,
} from "lucide-react";
import { StorlerLogo } from "@/components/StorlerLogo";

const links = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demo", label: "Product Demo" },
  { href: "/manual", label: "User Manual" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicNav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const scrollStopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (open) {
        setHidden(false);
        return;
      }
      if (window.scrollY <= 24) {
        setHidden(false);
        if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
        return;
      }

      setHidden(true);
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
      scrollStopTimer.current = setTimeout(() => {
        setHidden(false);
      }, 220);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md transition-all duration-300 ease-out will-change-transform ${
        hidden && !open
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="container-wide flex h-14 items-center justify-between">
        {/* BRAND */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center"
        >
          <StorlerLogo variant="icon" size={34} showWordmark subtitle="ONE PLATFORM" theme="light" />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold text-gray-600 transition-colors hover:text-[#5145CD]"
            >
              {item.label}
            </Link>
          ))}

          <a
            href="/#download"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 transition-colors hover:text-[#5145CD]"
          >
            <Download size={14} />
            App
          </a>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3.5 md:flex">
          <Link
            href="/login"
            className="text-xs font-bold text-gray-700 transition hover:text-[#5145CD]"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-indigo-200 transition hover:bg-[#4035B5]"
          >
            Get Started
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-gray-50 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-gray-100 bg-white shadow-lg md:hidden">
          <div className="container-wide space-y-1 py-3">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-indigo-50 hover:text-[#5145CD]"
              >
                {item.label}
                <ChevronRight size={14} />
              </Link>
            ))}

            <a
              href="/#download"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-indigo-50 hover:text-[#5145CD]"
            >
              <Download size={14} />
              Download app
            </a>

            <div className="grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700"
              >
                Sign in
              </Link>

              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#5145CD] px-3 py-2 text-xs font-bold text-white"
              >
                Start free
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
