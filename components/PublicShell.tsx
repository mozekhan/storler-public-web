"use client";

import { usePathname } from "next/navigation";
import { PublicNav } from "@/components/PublicNav";
import { PublicFooter } from "@/components/PublicFooter";

const AUTH_ROUTES = ["/login", "/signup", "/upgrade"];

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`)
  );

  if (isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <PublicNav />
      <div className="pt-14">{children}</div>
      <PublicFooter />
    </>
  );
}
