// 'use client';
// import Link from 'next/link';
// import { useState } from 'react';
// import { Menu, X, Sparkles } from 'lucide-react';

// export function PublicNav() {
//   const [open, setOpen] = useState(false);
//   const links = [
//     { href: '#features', label: 'Features' },
//     { href: '#pricing', label: 'Pricing' },
//     { href: '#how-it-works', label: 'How it works' },
//     { href: '#faq', label: 'FAQ' },
//   ];

//   return (
//     <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
//       <div className="container-wide flex h-16 items-center justify-between">
//         <Link href="/" className="flex items-center gap-2 font-bold text-xl">
//           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
//             <Sparkles size={18} className="text-white" />
//           </div>
//           Store Management
//         </Link>

//         <div className="hidden md:flex items-center gap-8">
//           {links.map((l) => (
//             <a key={l.href} href={l.href} className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
//               {l.label}
//             </a>
//           ))}
//           <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-primary">Sign in</Link>
//           <Link href="/signup" className="btn-primary text-sm px-5 py-2">Start free</Link>
//         </div>

//         <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
//           {open ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {open && (
//         <div className="md:hidden border-t border-gray-200 bg-white">
//           <div className="px-6 py-4 space-y-3">
//             {links.map((l) => (
//               <a key={l.href} href={l.href} className="block text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>
//                 {l.label}
//               </a>
//             ))}
//             <Link href="/login" className="block text-sm font-medium text-gray-700">Sign in</Link>
//             <Link href="/signup" className="btn-primary w-full text-sm">Start free</Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }







"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Download,
} from "lucide-react";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export function PublicNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
      <div className="container-wide flex h-[76px] items-center justify-between">

        {/* BRAND */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5145CD] text-white shadow-lg shadow-indigo-200">
            <Sparkles size={22} />
          </div>

          <div>
            <span className="block text-2xl font-extrabold tracking-tight text-[#172033]">
              storler<span className="text-[#5145CD]">.</span>
            </span>
            <span className="block -mt-1 text-[10px] font-medium tracking-widest text-gray-400">
              BUSINESS MANAGEMENT
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-gray-600 transition-colors hover:text-[#5145CD]"
            >
              {item.label}
            </a>
          ))}

          <a
            href="/#download"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-[#5145CD]"
          >
            <Download size={16} />
            Download app
          </a>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/login"
            className="text-sm font-bold text-gray-700 transition hover:text-[#5145CD]"
          >
            Sign in
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-[#5145CD] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-[#4035B5]"
          >
            Start for free
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:bg-gray-50 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-gray-100 bg-white shadow-xl md:hidden">
          <div className="container-wide space-y-2 py-5">

            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-indigo-50 hover:text-[#5145CD]"
              >
                {item.label}
                <ChevronDown size={16} className="-rotate-90" />
              </a>
            ))}

            <a
              href="/#download"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-indigo-50 hover:text-[#5145CD]"
            >
              <Download size={17} />
              Download app
            </a>

            <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-700"
              >
                Sign in
              </Link>

              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#5145CD] px-4 py-3 text-sm font-bold text-white"
              >
                Start free
                <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
