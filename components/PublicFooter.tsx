import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Play,
  Smartphone,
} from "lucide-react";
import { APP_DOWNLOADS } from "@/lib/app-downloads";
import { StorlerLogo } from "@/components/StorlerLogo";

export function PublicFooter() {
  return (
    <footer className="overflow-hidden bg-[#17152F] text-gray-300">
      <div className="container-wide py-10 lg:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <StorlerLogo variant="icon" size={38} showWordmark subtitle="ONE PLATFORM" theme="dark" />
            </Link>

            <p className="mt-3 max-w-sm text-xs leading-6 text-gray-400">
              Your Business. Every Operation. One Platform. Manage products,
              barcodes, inventory, mobile POS, verified payments, warehouse
              release, staff, multiple stores, reports, and data exports from
              one connected platform.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={APP_DOWNLOADS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Play size={14} fill="white" />
                Google Play
              </a>

              <a
                href={APP_DOWNLOADS.appleStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Smartphone size={14} />
                App Store
              </a>

              <a
                href={APP_DOWNLOADS.apk}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
              >
                <Download size={14} />
                Android APK
              </a>
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/features" className="transition hover:text-indigo-300">Features</Link></li>
              <li><Link href="/pricing" className="transition hover:text-indigo-300">Pricing &amp; Plans</Link></li>
              <li><Link href="/demo" className="transition hover:text-indigo-300">Interactive App Demo</Link></li>
              <li><Link href="/manual" className="transition hover:text-indigo-300">User Manual (Web)</Link></li>
              <li><Link href="/resources" className="transition hover:text-indigo-300">Resources</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">
              Company
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/about" className="transition hover:text-indigo-300">About Storler</Link></li>
              <li><Link href="/contact" className="transition hover:text-indigo-300">Contact sales</Link></li>
              <li><Link href="/privacy" className="transition hover:text-indigo-300">Privacy policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-indigo-300">Terms of service</Link></li>
              <li><Link href="/delete-account" className="transition hover:text-indigo-300">Delete account</Link></li>
              <li><a href="/llms.txt" className="transition hover:text-indigo-300">AI Documentation (llms.txt)</a></li>
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">
              Get started
            </h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/signup" className="transition hover:text-indigo-300">Create free account</Link></li>
              <li><Link href="/login" className="transition hover:text-indigo-300">Sign in</Link></li>
              <li><a href="/#download" className="transition hover:text-indigo-300">Mobile app</a></li>
              <li><a href="/docs/Storler-User-Manual.pdf" download="Storler-User-Manual.pdf" className="transition hover:text-emerald-300">Download User Manual (PDF)</a></li>
            </ul>

            <Link
              href="/signup"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-600"
            >
              Start free
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Storler. All rights reserved.</p>
          <p>Your Business. Every Operation. One Platform. · Products · Barcodes · Mobile POS · Warehouse · Reports · Exports</p>
        </div>
      </div>
    </footer>
  );
}
