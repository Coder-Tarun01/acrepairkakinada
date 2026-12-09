import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import {
  ALL_15_SERVICES,
  KAKINADA_COVERAGE_HIGHLIGHTS,
  SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/data/siteData';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'All AC, Heating & HVAC Services in Kakinada',
  description:
    'Explore our complete catalog of AC repair Kakinada, A/C installation, foam-jet cleaning, vent sanitization, filter replacement, heating system & HVAC maintenance services.',
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/services`,
  },
};

export default function ServicesCatalogPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Services', url: `${SITE_CONFIG.siteUrl}/services` },
  ]);

  const categories = [
    {
      id: 'repair',
      title: 'Repair & Troubleshooting',
      subtitle: 'Fast diagnostics for Split, Window, Cassette, Heat Pump & Central HVAC faults.',
    },
    {
      id: 'installation',
      title: 'Installation & Dismantlement',
      subtitle: 'Vacuum-tested AC installation, climate setup, and zero-gas-loss dismantlement.',
    },
    {
      id: 'maintenance',
      title: 'Maintenance, Cleaning & Air Quality',
      subtitle: 'Foam-jet coil cleaning, vent sanitization, filter replacement, and seasonal AMC.',
    },
  ] as const;

  const whatsappUrl = buildWhatsAppUrl(
    'Hello AC Repair Kakinada! I would like to discuss an AC or HVAC service.'
  );

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Page Hero */}
      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8] font-semibold">Services</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Complete AC, Heating &amp; HVAC Services in Kakinada
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Whether you need urgent AC repair Kakinada, precision AC installation Kakinada, or
            preventive HVAC system maintenance, our certified technicians arrive within 60 minutes.
            Discuss directly on call or WhatsApp for a tailored quote.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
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
              <span>Discuss Directly on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Categorized Service Catalog */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {categories.map((cat) => {
            const items = SERVICES.filter((s) => s.category === cat.id);
            return (
              <div key={cat.id}>
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">{cat.title}</h2>
                  <p className="mt-1 text-sm sm:text-base text-[#475569]">{cat.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service, idx) => (
                    <Reveal key={service.slug} delayMs={Math.min(idx * 50, 200)} className="flex">
                      <article className="w-full group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0EA5E9]/50 transition-all duration-300 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/services/${service.slug}`}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
                        >
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            width={800}
                            height={600}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 right-3">
                            <span className="px-2.5 py-1 rounded-lg bg-[#0B192C]/85 backdrop-blur-xs text-[#14B8A6] text-xs font-bold border border-white/15">
                              {service.quoteLabel}
                            </span>
                          </div>
                          {service.badge && (
                            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0EA5E9] text-white text-[11px] font-bold">
                              {service.badge}
                            </span>
                          )}
                        </Link>
                        <div className="p-6 pb-0">
                          <h3 className="text-xl font-bold text-[#0F172A]">
                            <Link
                              href={`/services/${service.slug}`}
                              className="hover:text-[#0284C7] transition-colors"
                            >
                              {service.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                            {service.longDescription}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] hover:underline"
                        >
                          <span>View Service Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/?service=${encodeURIComponent(service.bookingValue)}#booking`}
                          className="px-3.5 py-2 rounded-xl bg-[#0B192C] hover:bg-[#0284C7] text-white text-xs font-bold transition-colors"
                        >
                          Book Now
                        </Link>
                      </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 15-Service Directory & Kakinada Areas */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-4">
              Full List of AC &amp; HVAC Services Supported
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ALL_15_SERVICES.map((srv) => (
                <li key={srv.label}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#0284C7]/10 text-sm font-semibold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                    <span>{srv.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-4">
              Available All Over Kakinada
            </h2>
            <p className="text-sm text-[#475569] mb-4">
              All 15 services above are available with fast doorstep technician dispatch all over
              Kakinada, Andhra Pradesh:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KAKINADA_COVERAGE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC]"
                >
                  <p className="text-xs font-bold text-[#0F172A]">{item.title}</p>
                  <p className="mt-1 text-xs text-[#475569]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
