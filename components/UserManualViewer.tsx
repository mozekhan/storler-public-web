"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Download,
  Printer,
  Search,
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  PlayCircle,
  ArrowRight,
} from "lucide-react";
import manualData from "@/lib/user-manual-data.json";

const MANUAL_PDF_URL = "/docs/Storler-User-Manual.pdf";

export default function UserManualViewer() {
  const { meta, chapters } = manualData;
  const [activeId, setActiveId] = useState<string>(chapters[0].id);
  const [query, setQuery] = useState("");
  const [tocOpen, setTocOpen] = useState(false);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter((ch) => {
      const hay = [
        ch.title,
        ch.summary,
        ...(ch.paragraphs || []),
        ...(ch.steps || []),
        ...(ch.troubleshooting || []),
        ...((ch.faqs || []).flatMap((f) => [f.q, f.a])),
        ...((ch.glossary || []).flatMap((g) => [g.term, g.def])),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [chapters, query]);

  const activeIdx = chapters.findIndex((c) => c.id === activeId);
  const prevChapter = activeIdx > 0 ? chapters[activeIdx - 1] : null;
  const nextChapter = activeIdx < chapters.length - 1 ? chapters[activeIdx + 1] : null;

  const jumpTo = (id: string) => {
    setActiveId(id);
    setTocOpen(false);
    if (typeof document !== "undefined") {
      const el = document.getElementById(`ch-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Action Banner */}
      <div className="rounded-3xl bg-[#17152F] p-6 text-white shadow-lg sm:p-8 print:hidden">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <BookOpen size={12} /> Version {meta.version} · Updated {meta.updatedDate}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-indigo-200">
                23 Complete Chapters
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              {meta.title}
            </h1>
            <p className="mt-2 text-xs leading-6 text-gray-300 sm:text-sm">
              Beginner-friendly, step-by-step instructions to take you from creating your Storler account
              to running products, barcodes, Mobile POS, verified payments, warehouse release, printers,
              staff, reports, and data exports independently.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={MANUAL_PDF_URL}
              download="Storler-User-Manual.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400"
            >
              <Download size={15} /> Download PDF Manual
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <Printer size={15} /> Print Version
            </button>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-4 py-3 text-xs font-bold text-indigo-100 transition hover:bg-indigo-500/30"
            >
              <PlayCircle size={15} /> Interactive Demo
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the manual (e.g. barcode, thermal printer, warehouse release, export, staff)…"
              className="h-11 w-full rounded-xl border border-white/15 bg-white/10 pl-10 pr-4 text-xs text-white placeholder:text-gray-400 outline-none focus:border-emerald-400 focus:bg-white/15"
            />
          </div>
          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white lg:hidden"
          >
            {tocOpen ? <X size={15} /> : <Menu size={15} />}
            Table of Contents ({chapters.length})
          </button>
        </div>
      </div>

      {/* Main Layout: Sticky TOC Sidebar + Chapter Content */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Sidebar Table of Contents */}
        <aside
          className={`lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs print:hidden ${
            tocOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
              Table of Contents
            </h2>
            <span className="text-[11px] font-bold text-[#5145CD]">
              {filteredChapters.length} / {chapters.length}
            </span>
          </div>
          <nav aria-label="User manual chapters" className="max-h-[68vh] space-y-1 overflow-y-auto pr-1">
            {filteredChapters.map((ch) => {
              const isCurrent = ch.id === activeId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    isCurrent
                      ? "bg-indigo-50 font-bold text-[#5145CD]"
                      : "font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span className="w-5 shrink-0 font-bold text-gray-400">{ch.number}.</span>
                  <span className="leading-4">{ch.title}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Chapters Body */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          {filteredChapters.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
              <p className="text-sm font-bold text-gray-900">
                No manual chapters match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 rounded-lg bg-[#5145CD] px-4 py-2 text-xs font-bold text-white"
              >
                Clear search
              </button>
            </div>
          ) : (
            filteredChapters.map((ch) => (
              <article
                key={ch.id}
                id={`ch-${ch.id}`}
                onMouseEnter={() => setActiveId(ch.id)}
                className="scroll-mt-24 rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8 break-inside-avoid-page"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-extrabold text-[#5145CD]">
                    Chapter {ch.number}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-black tracking-tight text-gray-900 sm:text-2xl">
                  {ch.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-gray-500 sm:text-sm">
                  {ch.summary}
                </p>

                <div className={`mt-5 grid gap-6 ${ch.screenshot ? "md:grid-cols-12" : ""}`}>
                  <div className={ch.screenshot ? "md:col-span-8 space-y-4" : "space-y-4"}>
                    {(ch.paragraphs || []).map((p, idx) => (
                      <p key={idx} className="text-sm leading-6 text-gray-700">
                        {p}
                      </p>
                    ))}

                    {ch.steps && ch.steps.length > 0 && (
                      <div className="pt-1">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                          {ch.stepsTitle || "Step-by-Step Guide"}
                        </h3>
                        <ol className="mt-2.5 space-y-2.5">
                          {ch.steps.map((st, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs leading-5 text-gray-800 sm:text-sm"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-extrabold text-[#5145CD]">
                                {idx + 1}
                              </span>
                              <span>{st}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {ch.faqs && ch.faqs.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {ch.faqs.map((item) => (
                          <div
                            key={item.q}
                            className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4"
                          >
                            <h3 className="text-sm font-bold text-gray-900">{item.q}</h3>
                            <p className="mt-1.5 text-xs leading-5 text-gray-700 sm:text-sm">
                              {item.a}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {ch.glossary && ch.glossary.length > 0 && (
                      <div className="grid gap-3 pt-2 sm:grid-cols-2">
                        {ch.glossary.map((g) => (
                          <div
                            key={g.term}
                            className="rounded-2xl border border-gray-100 bg-gray-50/70 p-3.5"
                          >
                            <div className="text-xs font-extrabold text-[#5145CD]">{g.term}</div>
                            <p className="mt-1 text-xs leading-5 text-gray-700">{g.def}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {ch.tip && (
                      <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <Lightbulb size={17} className="mt-0.5 shrink-0 text-emerald-700" />
                        <p className="text-xs leading-5 text-emerald-950">
                          <span className="font-extrabold">Tip: </span>
                          {ch.tip}
                        </p>
                      </div>
                    )}

                    {ch.troubleshooting && ch.troubleshooting.length > 0 && (
                      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
                          <AlertTriangle size={15} className="text-amber-700" />
                          Troubleshooting
                        </div>
                        <ul className="space-y-1.5">
                          {ch.troubleshooting.map((t, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs leading-5 text-amber-950"
                            >
                              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-700" />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {ch.screenshot && (
                    <div className="md:col-span-4 flex flex-col items-center">
                      <div className="w-full max-w-[210px] rounded-[1.8rem] border-[5px] border-gray-900 bg-gray-900 p-1 shadow-lg">
                        <img
                          src={ch.screenshot}
                          alt={ch.screenshotCaption || ch.title}
                          loading="lazy"
                          className="w-full rounded-[1.35rem] object-cover"
                        />
                      </div>
                      {ch.screenshotCaption && (
                        <p className="mt-2 text-center text-[11px] leading-4 text-gray-500 max-w-[220px]">
                          {ch.screenshotCaption}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))
          )}

          {/* Quick Bottom Navigation & Support CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 print:hidden">
            <button
              type="button"
              disabled={!prevChapter}
              onClick={() => prevChapter && jumpTo(prevChapter.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:border-[#5145CD] hover:text-[#5145CD] disabled:opacity-40"
            >
              <ChevronLeft size={15} /> {prevChapter ? `Ch. ${prevChapter.number}: ${prevChapter.title}` : "Start"}
            </button>

            <button
              type="button"
              disabled={!nextChapter}
              onClick={() => nextChapter && jumpTo(nextChapter.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5145CD] px-4 py-2 text-xs font-bold text-white hover:bg-[#4035B5] disabled:opacity-40"
            >
              {nextChapter ? `Ch. ${nextChapter.number}: ${nextChapter.title}` : "End"} <ChevronRight size={15} />
            </button>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
            <div>
              <h3 className="text-sm font-extrabold text-gray-900">Need additional help?</h3>
              <p className="mt-1 text-xs text-gray-600">
                Contact Storler Support at {meta.supportEmail} or submit a ticket inside the app under Profile → Help &amp; Support.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#5145CD] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#4035B5]"
            >
              Contact Support <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
