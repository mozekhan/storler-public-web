// import Link from 'next/link';
// import { Sparkles } from 'lucide-react';

// export function PublicFooter() {
//   return (
//     <footer className="bg-gray-900 text-gray-300">
//       <div className="container-wide py-16">
//         <div className="grid md:grid-cols-4 gap-12">
//           <div>
//             <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
//               <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
//                 <Sparkles size={18} className="text-white" />
//               </div>
//               Store Management
//             </div>
//             <p className="text-sm text-gray-400">
//               The modern POS and business management platform for growing retailers.
//             </p>
//           </div>

//           <div>
//             <h3 className="font-semibold text-white mb-4">Product</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#features" className="hover:text-white">Features</a></li>
//               <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
//               <li><a href="#how-it-works" className="hover:text-white">How it works</a></li>
//               <li><a href="#faq" className="hover:text-white">FAQ</a></li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="font-semibold text-white mb-4">Company</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="/about" className="hover:text-white">About</a></li>
//               <li><a href="/contact" className="hover:text-white">Contact</a></li>
//               <li><a href="/privacy" className="hover:text-white">Privacy</a></li>
//               <li><a href="/terms" className="hover:text-white">Terms</a></li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="font-semibold text-white mb-4">Get the app</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-white">iOS (App Store)</a></li>
//               <li><a href="#" className="hover:text-white">Android (Play Store)</a></li>
//             </ul>
//           </div>
//         </div>

//         <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-gray-400 text-center">
//           © {new Date().getFullYear()} Store Management. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// }













import Link from "next/link";
import {
  Sparkles,
  ArrowUpRight,
  Download,
  Play,
  Smartphone,
  Mail,
} from "lucide-react";
import { APP_DOWNLOADS } from "@/lib/app-downloads";

export function PublicFooter() {
  return (
    <footer className="overflow-hidden bg-[#17152F] text-gray-300">

      <div className="container-wide py-16 lg:py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5145CD] text-white shadow-lg shadow-indigo-950/30">
                <Sparkles size={24} />
              </div>

              <span className="text-3xl font-extrabold tracking-tight text-white">
                storler<span className="text-indigo-400">.</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              One powerful platform to manage your sales, inventory,
              staff and business operations. Everything your business
              needs, beautifully connected.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <a
                href={APP_DOWNLOADS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 transition hover:bg-white/20"
              >
                <Play size={19} fill="white" />
                <span className="text-left">
                  <span className="block text-[9px] text-gray-400">
                    GET IT ON
                  </span>
                  <span className="text-sm font-bold text-white">
                    Google Play
                  </span>
                </span>
              </a>

              <a
                href={APP_DOWNLOADS.appleStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 transition hover:bg-white/20"
              >
                <Smartphone size={20} />
                <span className="text-left">
                  <span className="block text-[9px] text-gray-400">
                    DOWNLOAD ON
                  </span>
                  <span className="text-sm font-bold text-white">
                    App Store
                  </span>
                </span>
              </a>

            </div>

            <a
              href={APP_DOWNLOADS.apk}
              download
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition hover:text-white"
            >
              <Download size={16} />
              Download Android APK
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Product
            </h3>

            <ul className="space-y-4 text-sm">
              <li><a href="/#features" className="transition hover:text-indigo-300">Features</a></li>
              <li><a href="/#pricing" className="transition hover:text-indigo-300">Pricing</a></li>
              <li><a href="/#how-it-works" className="transition hover:text-indigo-300">How it works</a></li>
              <li><a href="/#faq" className="transition hover:text-indigo-300">FAQs</a></li>
              <li><a href="/#download" className="transition hover:text-indigo-300">Download app</a></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Company
            </h3>

            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="transition hover:text-indigo-300">About us</Link></li>
              <li><Link href="/contact" className="transition hover:text-indigo-300">Contact us</Link></li>
              <li><Link href="/privacy" className="transition hover:text-indigo-300">Privacy policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-indigo-300">Terms of service</Link></li>
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Get started
            </h3>

            <ul className="space-y-4 text-sm">
              <li><Link href="/signup" className="transition hover:text-indigo-300">Create account</Link></li>
              <li><Link href="/login" className="transition hover:text-indigo-300">Sign in</Link></li>
            </ul>

            <Link
              href="/signup"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-600"
            >
              Start for free
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center text-xs text-gray-500 sm:flex-row sm:text-left">

          <p>
            © {new Date().getFullYear()} Storler. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Business management, made simpler.
          </p>

          <Link
            href="/"
            className="font-semibold text-gray-400 transition hover:text-white"
          >
            Back to top ↑
          </Link>

        </div>

      </div>
    </footer>
  );
}
