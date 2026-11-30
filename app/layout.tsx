import './globals.css';
import type { Metadata } from 'next';
import { PublicNav } from '@/components/PublicNav';
import { PublicFooter } from '@/components/PublicFooter';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://storler.com'),
  title: {
    default: 'Storler — Modern POS & Business Management',
    template: '%s | Storler',
  },
  description: 'The all-in-one platform for retail, wholesale, and multi-branch businesses. Manage sales, inventory, staff, and analytics from anywhere.',
  openGraph: {
    title: 'Storler — Modern POS & Business Management',
    description: 'The all-in-one platform for retail, wholesale, and multi-branch businesses.',
    type: 'website',
    siteName: 'Storler',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Storler — Modern POS & Business Management',
    description: 'The all-in-one platform for retail, wholesale, and multi-branch businesses.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PublicNav />
        <div>{children}</div>
        <PublicFooter />
      </body>
    </html>
  );
}
