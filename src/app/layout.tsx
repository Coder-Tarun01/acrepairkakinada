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
import { buildHvacBusinessSchema } from '@/lib/schema';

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
    default: 'AC Repair Kakinada | Fast AC Service, Installation & HVAC Specialists',
    template: '%s | AC Repair Kakinada',
  },
  description:
    'Trusted AC repair Kakinada, AC service in Kakinada, AC installation Kakinada & HVAC repair Kakinada. Same-day 60-minute doorstep arrival all over Kakinada, Andhra Pradesh.',
  keywords: [
    'AC repair Kakinada',
    'AC service in Kakinada',
    'AC installation Kakinada',
    'HVAC repair Kakinada',
    'A/C system repair Kakinada',
    'Foam-jet AC cleaning Kakinada',
    'AC vent cleaning Kakinada',
  ],
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: 'AC Repair Kakinada | Fast AC Service, Installation & HVAC Specialists',
    description:
      'Certified technicians arriving within 60 minutes across Kakinada, AP. Discuss directly for custom quotes, genuine spares, and reliable foam-jet deep cleaning.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AC Repair Kakinada | Same-Day AC & HVAC Service',
    description:
      'Fast AC repair, installation, foam-jet cleaning & HVAC maintenance across Kakinada, Andhra Pradesh.',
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
        <JsonLd data={buildHvacBusinessSchema()} />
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
