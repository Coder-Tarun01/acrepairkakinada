import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { KAKINADA_COVERAGE_HIGHLIGHTS } from '@/data/siteData';
import { Reveal } from '@/components/Reveal';

export const ServiceAreas: React.FC = () => {
  return (
    <section id="areas" className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#14B8A6]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              All Over Kakinada, Andhra Pradesh
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Doorstep AC &amp; HVAC Service All Over Kakinada
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Our mobile service teams operate all over Kakinada and surrounding suburbs for rapid
              same-day doorstep arrival across residential homes, apartments, clinics, and
              commercial spaces.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7]">
                <Clock className="w-4 h-4 text-[#14B8A6]" />
                <span>60-Minute Express Arrival</span>
              </span>
              <Link
                href="/#booking"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#0284C7] transition-colors"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {KAKINADA_COVERAGE_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 55}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 hover:bg-white hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:shadow-sm transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
