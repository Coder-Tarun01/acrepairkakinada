import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { BrandsStrip } from '@/components/BrandsStrip';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { PricingSection } from '@/components/PricingSection';
import { ServiceAreas } from '@/components/ServiceAreas';
import { BookingSection } from '@/components/BookingSection';
import { CustomerReviewsSection } from '@/components/CustomerReviewsSection';
import { HelpfulGuidesSection } from '@/components/HelpfulGuidesSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { FAQS, SITE_CONFIG } from '@/data/siteData';
import { buildFaqSchema } from '@/lib/schema';
import { getPublishedReviews } from '@/lib/reviews';
import { ArrowRight } from 'lucide-react';

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: 'AC Repair in Kakinada | Inti Tarun Services',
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
      'Need AC repair in Kakinada? Inti Tarun Services connects you with local AC technicians for repair, cleaning and maintenance. Contact us on WhatsApp.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AC Repair in Kakinada | Inti Tarun Services',
    description:
      'Need AC repair in Kakinada? Connect with independent local AC technicians via WhatsApp or call.',
  },
};

export default async function HomePage() {
  const publishedReviews = await getPublishedReviews();

  return (
    <>
      <JsonLd data={buildFaqSchema(FAQS)} />
      <Hero />
      <HowItWorks />
      <ServicesShowcase />
      <BrandsStrip />
      <WhyChooseUs />
      <PricingSection />
      <ServiceAreas />
      <BookingSection />
      <CustomerReviewsSection reviews={publishedReviews} />
      <HelpfulGuidesSection />

      {/* Integrated FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0369A1] text-xs font-bold uppercase tracking-wider mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Answers about how our AC technician referral service works, pricing discussions, and
              AC maintenance in Kakinada.
            </p>
          </div>

          <FaqAccordion items={FAQS} />

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0369A1] hover:underline"
            >
              <span>View Full AC &amp; HVAC FAQ Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
