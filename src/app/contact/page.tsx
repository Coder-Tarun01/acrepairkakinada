import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';
import { BookingSection } from '@/components/BookingSection';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact AC Repair Kakinada | Book Doorstep AC & HVAC Service',
  description:
    'Contact AC Repair Kakinada for same-day AC repair, installation, foam-jet cleaning, and HVAC maintenance all over Kakinada, Andhra Pradesh. Reach us directly by phone, WhatsApp, or online request.',
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/contact`,
  },
  openGraph: {
    title: 'Contact AC Repair Kakinada | All Over Kakinada Dispatch',
    description:
      'Discuss directly on call or WhatsApp, or book certified doorstep AC & HVAC technicians all over Kakinada.',
    url: `${SITE_CONFIG.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Contact', url: `${SITE_CONFIG.siteUrl}/contact` },
  ]);

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact AC Repair Kakinada',
    url: `${SITE_CONFIG.siteUrl}/contact`,
    description:
      'Contact AC Repair Kakinada for AC repair, installation, cleaning, and HVAC service requests all over Kakinada, Andhra Pradesh.',
    mainEntity: {
      '@id': `${SITE_CONFIG.siteUrl}/#business`,
    },
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello AC Repair Kakinada! I would like to discuss an AC or HVAC service in Kakinada.'
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactPageSchema} />

      {/* Contact Hero */}
      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-slate-400 mb-4 flex items-center gap-2"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#38BDF8] font-semibold">Contact</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14B8A6]/20 text-[#14B8A6] text-xs font-bold mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>All Over Kakinada • 7 Days a Week</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Contact AC Repair Kakinada
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Need fast AC repair, installation, foam-jet cleaning, or HVAC support anywhere in
              Kakinada? Discuss your requirement directly with our team on call or WhatsApp, or
              submit a quick booking request below.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call AC Repair Kakinada"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <span>Quick Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Reveal delayMs={0}>
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call AC Repair Kakinada"
                className="block h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 hover:bg-white hover:border-[#0284C7] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">Direct Phone Support</h2>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Tap to call our Kakinada service coordinator directly for immediate assistance.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7]">
                  <span>Call Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={60}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 hover:bg-white hover:border-[#14B8A6] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/10 text-[#0F766E] flex items-center justify-center mb-4">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">WhatsApp Quote &amp; Booking</h2>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Share your AC issue or photo on WhatsApp to discuss directly and confirm a visit.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={120}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="block h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 hover:bg-white hover:border-[#0284C7] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#38BDF8] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">Email Inquiries &amp; AMC</h2>
                <p className="mt-1.5 text-sm text-[#475569] break-all">{SITE_CONFIG.email}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7]">
                  <span>Send Email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
                <div className="w-11 h-11 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">Coverage &amp; Hours</h2>
                <p className="mt-1.5 text-sm text-[#475569] flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.serviceCoverage}</span>
                </p>
                <p className="mt-2 text-xs font-semibold text-[#0F172A]">
                  {SITE_CONFIG.workingHours}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
