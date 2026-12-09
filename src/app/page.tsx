import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { BrandsStrip } from '@/components/BrandsStrip';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { PricingSection } from '@/components/PricingSection';
import { ServiceAreas } from '@/components/ServiceAreas';
import { BookingSection } from '@/components/BookingSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { FAQS, SITE_CONFIG } from '@/data/siteData';
import { buildFaqSchema } from '@/lib/schema';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AC Repair Kakinada | AC Service, Installation & HVAC Repair in Kakinada',
  description:
    'Looking for reliable AC repair Kakinada? Same-day AC service in Kakinada, Split & Window AC installation Kakinada, foam-jet cleaning, and HVAC repair Kakinada by certified technicians.',
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(FAQS)} />
      <Hero />
      <ServicesShowcase />
      <BrandsStrip />
      <WhyChooseUs />
      <PricingSection />
      <ServiceAreas />
      <BookingSection />

      {/* Integrated FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-bold uppercase tracking-wider mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Helpful answers on AC repair, gas refilling, installation, and AMC in Kakinada.
            </p>
          </div>

          <Reveal>
            <FaqAccordion items={FAQS} />
          </Reveal>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:underline"
            >
              <span>View Full Kakinada AC &amp; HVAC FAQ Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
