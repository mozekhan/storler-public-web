import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Your Storler Account",
  description:
    "Request permanent deletion of your Storler account and associated personal data. Review what data is deleted, anonymized, or retained under legal obligations.",
  alternates: {
    canonical: "/delete-account",
  },
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
