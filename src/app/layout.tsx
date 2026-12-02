import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { profile } from '@/data/profile';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

// TODO: set NEXT_PUBLIC_SITE_URL in Vercel to the real domain so social previews resolve.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:9002';
const title = `${profile.name} — Software Engineer`;
const description =
  'Software engineer working across cloud platforms, full-stack development and applied AI. Selected projects and experience.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: profile.name,
    images: [{ url: '/images/dp.jpg', alt: profile.name }],
  },
  twitter: { card: 'summary', title, description, images: ['/images/dp.jpg'] },
};

export const viewport: Viewport = {
  themeColor: '#101318',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
