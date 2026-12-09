import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import {
  KAKINADA_COVERAGE_HIGHLIGHTS,
  SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
  getServiceBySlug,
} from '@/data/siteData';
import { BookingSection } from '@/components/BookingSection';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/schema';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const canonicalUrl = `${SITE_CONFIG.siteUrl}/services/${service.slug}`;

  return {
    title: `${service.title} in Kakinada`,
    description: `${service.title} in Kakinada, AP by certified technicians. ${service.shortDescription} Discuss directly on call or WhatsApp for a custom quote.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.title} in Kakinada | AC Repair Kakinada`,
      description: service.longDescription,
      url: canonicalUrl,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}${service.image}`,
          width: 1200,
          height: 900,
          alt: service.imageAlt,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const serviceSchema = buildServiceSchema(service);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Services', url: `${SITE_CONFIG.siteUrl}/services` },
    { name: service.title, url: `${SITE_CONFIG.siteUrl}/services/${service.slug}` },
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello AC Repair Kakinada! I would like to discuss a quote for ${service.title} in Kakinada.`
  );

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Header Banner */}
      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-4 flex flex-wrap items-center gap-2">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-[#38BDF8] font-semibold">{service.title}</span>
              </nav>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14B8A6]/20 text-[#14B8A6] text-xs font-bold mb-4">
                <span>{service.categoryLabel}</span>
                <span>•</span>
                <span>{service.quoteLabel}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {service.title} in Kakinada, Andhra Pradesh
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {service.longDescription}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors"
                >
                  <span>Book {service.title}</span>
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
                  aria-label="Call AC Repair Kakinada"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 animate-fade-in-up-delay">
              <div className="relative rounded-3xl p-2 bg-gradient-to-br from-white/15 to-white/5 border border-white/15 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-900">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* What's Included */}
          <Reveal className="lg:col-span-6">
            <div className="h-full bg-[#F8FAFC] rounded-3xl border border-slate-200 p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-5">
              What&apos;s Included in Our {service.title}
            </h2>
            <ul className="space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#475569]">
                  <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            </div>
          </Reveal>

          {/* Common Issues Solved */}
          <Reveal delayMs={70} className="lg:col-span-6">
            <div className="h-full bg-[#F8FAFC] rounded-3xl border border-slate-200 p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-5">
              Common Issues We Solve in Kakinada
            </h2>
            <ul className="space-y-3.5">
              {service.commonIssues.map((issue) => (
                <li key={issue} className="flex items-start gap-3 text-sm sm:text-base text-[#475569]">
                  <AlertTriangle className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{issue}</span>
                </li>
              ))}
            </ul>
            {service.aliases.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Also Covered Under This Service
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.aliases.map((alias) => (
                    <span
                      key={alias}
                      className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0F172A]"
                    >
                      {alias}
                    </span>
                  ))}
                </div>
              </div>
            )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Kakinada Areas & Related Services */}
      <section className="py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Available All Over Kakinada
            </h2>
            <p className="text-sm text-[#475569] mb-4">
              Our mobile technicians provide same-day doorstep {service.title.toLowerCase()} all
              over Kakinada, Andhra Pradesh for homes, apartments, clinics, and commercial spaces.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KAKINADA_COVERAGE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200"
                >
                  <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-[#0F172A]">{item.title}</span>
                    <span className="block text-xs text-[#475569] mt-0.5">
                      {item.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Related AC &amp; HVAC Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-sm font-bold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                >
                  <span>{rel.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingSection defaultService={service.bookingValue} />
    </>
  );
}
