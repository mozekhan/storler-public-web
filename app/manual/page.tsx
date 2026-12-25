import type { Metadata } from "next";
import UserManualViewer from "@/components/UserManualViewer";

export const metadata: Metadata = {
  title: "Storler Complete User Manual (Web & Downloadable PDF)",
  description:
    "Beginner-friendly 23-chapter Storler User Manual with real screenshots. Learn onboarding, products, automatic barcodes, Mobile POS, payments, warehouse release, 58mm/80mm Bluetooth printers, staff permissions, reports, and data exports.",
  alternates: { canonical: "/manual" },
  openGraph: {
    title: "Storler Complete User Manual — 23 Illustrated Chapters",
    description:
      "Read online, print, or download the searchable PDF User Manual for Storler.",
    url: "/manual",
  },
};

export default function UserManualPage() {
  return (
    <main className="bg-[#F8F9FC] pt-24 pb-20 print:bg-white print:pt-4">
      <div className="container-wide">
        <UserManualViewer />
      </div>
    </main>
  );
}
