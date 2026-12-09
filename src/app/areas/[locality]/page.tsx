import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Clock, ArrowRight, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import {
  LOCALITIES,
  SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
  getLocalityBySlug,
} from '@/data/siteData';
import { BookingSection } from '@/components/BookingSection';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildLocalityServiceSchema } from '@/lib/schema';

interface LocalityPageProps {
  params: Promise<{ locality: string }>;
}

export function generateStaticParams() {
  return LOCALITIES.map((loc) => ({
    locality: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocalityPageProps): Promise<Metadata> {
  const { locality } = await params;
  const area = getLocalityBySlug(locality);
  if (!area) return {};

  const canonicalUrl = `${SITE_CONFIG.siteUrl}/areas/${area.slug}`;

  return {
    title: `AC Repair & HVAC Service in ${area.name}, Kakinada`,
    description: `Fast AC repair in ${area.name}, Kakinada (${area.pincode}) with ~${area.eta} doorstep arrival. Split & Window AC installation, foam-jet cleaning, and HVAC maintenance.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `AC Repair in ${area.name}, Kakinada | AC Repair Kakinada`,
      description: area.intro,
      url: canonicalUrl,
    },
  };
}

export default async function LocalityDetailPage({ params }: LocalityPageProps) {
  const { locality } = await params;
  const area = getLocalityBySlug(locality);

  if (!area) {
    notFound();
  }

  const localitySchema = buildLocalityServiceSchema(area);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Service Areas', url: `${SITE_CONFIG.siteUrl}/#areas` },
    { name: area.name, url: `${SITE_CONFIG.siteUrl}/areas/${area.slug}` },
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello AC Repair Kakinada! I need AC service in ${area.name}, Kakinada (${area.pincode}).`
  );

  return (
    <>
      <JsonLd data={localitySchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Locality Hero */}
      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-4 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#areas" className="hover:text-white transition-colors">
              Service Areas
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8] font-semibold">{area.name}</span>
          </nav>

          <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#38BDF8] mb-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
              Estimated Arrival: ~{area.eta}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              PIN {area.pincode} ({area.landmark})
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-4xl">
            AC Repair, Installation &amp; Service in {area.name}, Kakinada
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {area.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors"
            >
              <span>Book Technician in {area.name}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Discuss Directly on WhatsApp</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Local Coverage & Services */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-[#F8FAFC] rounded-3xl border border-slate-200 p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Why Choose Our {area.name} Dispatch Team
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{area.localNotes}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]">
              <span className="text-[#0F172A] font-bold">Nearby coverage:</span>
              {area.nearbyAreas.map((near) => {
                const match = LOCALITIES.find((l) => l.name === near);
                return match ? (
                  <Link
                    key={near}
                    href={`/areas/${match.slug}`}
                    className="px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-[#0284C7] text-[#0284C7]"
                  >
                    {near}
                  </Link>
                ) : (
                  <span key={near} className="px-3 py-1 rounded-lg bg-white border border-slate-200">
                    {near}
                  </span>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-6">
              Popular Services Available in {area.name}, Kakinada
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group p-5 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#0284C7] hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-[#0F766E] bg-[#14B8A6]/10 px-2.5 py-0.5 rounded-md">
                      {srv.quoteLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0284C7]">
                    {srv.title} in {area.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#475569]">
            <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0" />
            <span>
              All repairs and installations in {area.name} carry our 30-day written service
              warranty.
            </span>
          </div>
        </div>
      </section>

      <BookingSection defaultArea={area.name} />
    </>
  );
}
