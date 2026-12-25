"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Info,
} from "lucide-react";
import { DEMO_CHAPTERS } from "@/lib/demo-data";

export default function InteractiveDemo() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [screenIdx, setScreenIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    DEMO_CHAPTERS[0].screens[0].hotspots[0]?.id || null,
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const chapter = DEMO_CHAPTERS[chapterIdx];
  const screen = chapter.screens[screenIdx] || chapter.screens[0];
  const activeHotspot =
    screen.hotspots.find((h) => h.id === activeHotspotId) || screen.hotspots[0] || null;

  const progressPct = Math.round(((chapterIdx + 1) / DEMO_CHAPTERS.length) * 100);

  const selectChapter = (idx: number) => {
    setChapterIdx(idx);
    setScreenIdx(0);
    setActiveHotspotId(DEMO_CHAPTERS[idx].screens[0]?.hotspots[0]?.id || null);
  };

  const selectScreen = (idx: number) => {
    setScreenIdx(idx);
    setActiveHotspotId(chapter.screens[idx]?.hotspots[0]?.id || null);
  };

  const handlePrev = () => {
    if (screenIdx > 0) {
      selectScreen(screenIdx - 1);
    } else if (chapterIdx > 0) {
      const prevCh = DEMO_CHAPTERS[chapterIdx - 1];
      setChapterIdx(chapterIdx - 1);
      const lastScreen = prevCh.screens.length - 1;
      setScreenIdx(lastScreen);
      setActiveHotspotId(prevCh.screens[lastScreen]?.hotspots[0]?.id || null);
    }
  };

  const handleNext = () => {
    if (screenIdx < chapter.screens.length - 1) {
      selectScreen(screenIdx + 1);
    } else if (chapterIdx < DEMO_CHAPTERS.length - 1) {
      selectChapter(chapterIdx + 1);
    }
  };

  const isFirst = chapterIdx === 0 && screenIdx === 0;
  const isLast =
    chapterIdx === DEMO_CHAPTERS.length - 1 && screenIdx === chapter.screens.length - 1;

  return (
    <div className="space-y-8">
      {/* Progress Bar & Demo Notice */}
      <div className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-[#5145CD]">
              <Sparkles size={12} /> Interactive Product Tour (Demo)
            </span>
            <span className="text-xs font-semibold text-gray-500">
              Chapter {chapter.number} of {DEMO_CHAPTERS.length}
            </span>
          </div>
          <span className="text-xs font-bold text-[#5145CD]">{progressPct}% complete</span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#5145CD] to-emerald-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Horizontal Chapter Pills (Mobile & Quick Jump) */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {DEMO_CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => selectChapter(idx)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#5145CD] text-white shadow-xs"
                    : "border border-gray-200 bg-gray-50 text-gray-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#5145CD]"
                }`}
              >
                {ch.number}. {ch.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left: Phone Mockup + Interactive Hotspots */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[300px] rounded-[2.4rem] border-[8px] border-gray-900 bg-gray-900 p-2 shadow-2xl">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-black">
              <img
                src={screen.image}
                alt={screen.alt}
                className="block w-full h-auto select-none"
              />

              {/* Interactive Hotspots */}
              {screen.hotspots.map((hs, idx) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveHotspotId(hs.id)}
                    aria-label={`Inspect ${hs.label}`}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-black transition shadow-lg ring-4 ${
                      isSelected
                        ? "bg-emerald-500 text-slate-950 ring-emerald-400/50 scale-110 z-20"
                        : "bg-[#5145CD] text-white ring-white/70 hover:scale-110 z-10"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}

              {/* Zoom Button */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="View screenshot full screen"
                className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-slate-900"
              >
                <Maximize2 size={12} /> Zoom
              </button>
            </div>
          </div>

          {/* Screen Switcher within Chapter */}
          {chapter.screens.length > 1 && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {chapter.screens.map((sc, idx) => (
                <button
                  key={sc.title}
                  type="button"
                  onClick={() => selectScreen(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    idx === screenIdx
                      ? "bg-gray-900 text-white"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-[#5145CD] hover:text-[#5145CD]"
                  }`}
                >
                  Screen {idx + 1}: {sc.title}
                </button>
              ))}
            </div>
          )}

          <p className="mt-2.5 text-center text-xs text-gray-500 max-w-xs">
            {screen.caption}
          </p>
        </div>

        {/* Right: Guided Explanation, Hotspot Inspector & Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-[#5145CD]">
                Demo {chapter.number}
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                {chapter.badge}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-gray-900">
              {chapter.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">{chapter.summary}</p>

            {/* Active Hotspot Callout */}
            {activeHotspot && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
                  <Info size={15} className="text-emerald-700 shrink-0" />
                  <span>Highlighted Feature: {activeHotspot.label}</span>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-emerald-950/80">
                  {activeHotspot.description}
                </p>
                {screen.hotspots.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {screen.hotspots.map((hs, idx) => (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => setActiveHotspotId(hs.id)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                          activeHotspot.id === hs.id
                            ? "bg-emerald-700 text-white"
                            : "bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                        }`}
                      >
                        {idx + 1}. {hs.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Key Capabilities */}
            <div className="mt-5 space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                What you can do here
              </h3>
              {chapter.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 text-xs leading-5 text-gray-700 sm:text-sm">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Prev / Next Controls */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={isFirst}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-800 transition hover:border-[#5145CD] hover:text-[#5145CD] disabled:opacity-40"
              >
                <ChevronLeft size={16} /> Previous
              </button>

              <span className="text-xs font-semibold text-gray-500">
                Screen {screenIdx + 1} of {chapter.screens.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                disabled={isLast}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#4035B5] disabled:opacity-40"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Demo Authenticity & CTA Strip */}
          <div className="rounded-2xl border border-indigo-100 bg-[#17152F] p-6 text-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Genuine Storler Mobile App Screenshots · Demo Account Data
            </p>
            <h3 className="mt-1.5 text-lg font-extrabold">
              Ready to try Storler with your own business?
            </h3>
            <p className="mt-1 text-xs leading-5 text-gray-300">
              This interactive tour uses real screenshots from the Storler Mobile App with demo store data. Create your free account in under 2 minutes.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5145CD] px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500"
              >
                Create Your Account <ArrowRight size={14} />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                Explore Pricing
              </Link>
              <Link
                href="/manual"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                <BookOpen size={14} /> User Manual
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={screen.title}
        >
          <div
            className="relative max-h-[92vh] max-w-md w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="mb-3 self-end inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25"
            >
              <X size={15} /> Close
            </button>
            <img
              src={screen.image}
              alt={screen.alt}
              className="max-h-[80vh] w-auto rounded-2xl border-4 border-gray-800 shadow-2xl"
            />
            <p className="mt-3 text-center text-xs font-semibold text-gray-200">
              {chapter.title} — {screen.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
