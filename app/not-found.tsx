import Link from "next/link";
import { StorlerLogo } from "@/components/StorlerLogo";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-[#F7F7FF] px-5 py-16">
      <div className="max-w-md w-full rounded-2xl bg-white border border-indigo-100 shadow-sm p-8 text-center">
        <div className="flex justify-center mb-4">
          <StorlerLogo variant="icon" size={44} theme="light" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#5145CD]">404</p>
        <h1 className="mt-1 text-xl font-extrabold text-[#172033]">Page not found</h1>
        <p className="mt-2 text-sm text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#5145CD] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#4035B5]"
        >
          Back to Storler
        </Link>
      </div>
    </main>
  );
}
