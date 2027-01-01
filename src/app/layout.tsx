import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { RouteLoader } from '@/components/RouteLoader';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG } from '@/data/siteData';
import { buildBusinessSchema, buildWebSiteSchema } from '@/lib/schema';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'AC Repair in Kakinada | Inti Tarun Services',
    template: '%s | Inti Tarun Services',
  },
  description:
    'Need AC repair in Kakinada? Inti Tarun Services connects you with local AC technicians for repair, cleaning and maintenance. Contact us on WhatsApp.',
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.businessName} — ${SITE_CONFIG.brandName}`,
    title: 'AC Repair in Kakinada | Inti Tarun Services',
    description:
      'Need AC repair in Kakinada? Inti Tarun Services connects you with independent local AC technicians for repair, cleaning, installation, and maintenance.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AC Repair in Kakinada | Inti Tarun Services',
    description:
      'Connect with independent local AC technicians in Kakinada for repair, cleaning, installation, and maintenance via WhatsApp or call.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0EA5E9]/20 selection:text-[#0B192C]">
        <JsonLd data={buildBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <Suspense fallback={null}>
          <RouteLoader />
        </Suspense>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
