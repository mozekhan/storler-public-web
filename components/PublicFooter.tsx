import Link from "next/link";
import {
  Sparkles,
  ArrowUpRight,
  Download,
  Play,
  Smartphone,
} from "lucide-react";
import { APP_DOWNLOADS } from "@/lib/app-downloads";

export function PublicFooter() {
  return (
    <footer className="overflow-hidden bg-[#17152F] text-gray-300">
      <div className="container-wide py-10 lg:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5145CD] text-white">
                <Sparkles size={18} />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                storler<span className="text-indigo-400">.</span>
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-xs leading-6 text-gray-400">
              All-in-one AI business management platform for retail, wholesale,
              and multi-branch commerce — uniting POS, QR-verified warehouse
              release, thermal printing, AI Product Studio, Document Design
              Studio, and real-time BI.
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
              <li><a href="/#features" className="transition hover:text-indigo-300">Features</a></li>
              <li><a href="/#how-it-works" className="transition hover:text-indigo-300">How it works</a></li>
              <li><a href="/#industries" className="transition hover:text-indigo-300">Industries</a></li>
              <li><a href="/#pricing" className="transition hover:text-indigo-300">Pricing</a></li>
              <li><a href="/#faq" className="transition hover:text-indigo-300">FAQ</a></li>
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
          <p>POS · QR Verification · Multi-Store Inventory · AI Studio · Catalogues · Quotations · BI</p>
        </div>
      </div>
    </footer>
  );
}
