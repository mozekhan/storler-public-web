import './globals.css';
import type { Metadata } from 'next';
import { PublicNav } from '@/components/PublicNav';
import { PublicFooter } from '@/components/PublicFooter';

export const metadata: Metadata = {
  title: 'Storler — Modern POS & Business Management',
  description: 'The all-in-one platform for retail, wholesale, and multi-branch businesses. Manage sales, inventory, staff, and analytics from anywhere.',
  openGraph: {
    title: 'Storler — Modern POS & Business Management',
    description: 'The all-in-one platform for retail, wholesale, and multi-branch businesses.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PublicNav />
        <main>{children}</main>
        <PublicFooter />
      </body>
    </html>
  );
}