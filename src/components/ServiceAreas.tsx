import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { KAKINADA_COVERAGE_HIGHLIGHTS, SITE_CONFIG } from '@/data/siteData';

export const ServiceAreas: React.FC = () => {
  return (
    <section id="areas" className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              Kakinada, Andhra Pradesh
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              AC Service &amp; Maintenance Across Kakinada
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {SITE_CONFIG.businessName} coordinates residential and commercial AC repair requests
              across Kakinada, Andhra Pradesh. We do not run a physical repair shop—visit timing
              and coverage depend on available independent local technicians.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0369A1] hover:underline"
              >
                <Phone className="w-4 h-4 text-[#0F766E]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <Link
                href="/#booking"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#0369A1] transition-colors"
              >
                <span>Request a Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {KAKINADA_COVERAGE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 hover:bg-white hover:-translate-y-0.5 hover:border-[#0284C7]/50 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
