import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { FAQS, SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'AC Repair & HVAC FAQ — Kakinada',
  description:
    'Answers to common questions about AC gas refilling, water leakage fixes, AC installation, Annual Maintenance Contracts (AMC), and supported AC brands in Kakinada.',
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/faq`,
  },
};

export default function FaqPage() {
  const faqSchema = buildFaqSchema(FAQS);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'FAQ', url: `${SITE_CONFIG.siteUrl}/faq` },
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Inti Tarun Services! I have a question about requesting an AC technician in Kakinada.'
  );

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8] font-semibold">FAQ</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            AC Repair &amp; HVAC Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
            Clear answers about how our local AC technician referral service works, direct pricing
            discussions, water leakage checks, and supported AC brands in Kakinada.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <FaqAccordion items={FAQS} />
          </Reveal>

          <div className="rounded-3xl bg-[#0B192C] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Need to Reach a Local AC Technician?
              </h2>
              <p className="mt-1.5 text-sm text-slate-200">
                Contact {SITE_CONFIG.businessName} on call or WhatsApp with your AC issue.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/#booking"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                <span>Request Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
