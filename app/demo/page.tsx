import type { Metadata } from "next";
import InteractiveDemo from "@/components/InteractiveDemo";

export const metadata: Metadata = {
  title: "Interactive App Demo — 12-Chapter Guided Storler Product Tour",
  description:
    "Explore Storler without registering. Walk through 12 interactive chapters with real mobile app screenshots: Dashboard, Products & Barcodes, Scanner, Inventory, Mobile POS, Payments, Warehouse Release, Bluetooth Printers, Staff, Reports, Multi-Store, and Data Export.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Storler Interactive Product Demo",
    description:
      "Guided 12-chapter interactive tour using genuine Storler Mobile App screenshots.",
    url: "/demo",
  },
};

export default function DemoPage() {
  return (
    <main className="bg-[#F8F9FC] pt-24 pb-20">
      <div className="container-wide">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#5145CD]">
            Your Business. Every Operation. One Platform.
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            Interactive Storler Mobile App Demo
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            Click through 12 guided chapters built from real Storler Mobile App screenshots.
            Tap numbered hotspots on each screen to see how every workflow connects — no account required.
          </p>
        </div>

        <InteractiveDemo />
      </div>
    </main>
  );
}
