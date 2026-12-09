import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { LOCALITIES } from '@/data/siteData';

export const ServiceAreas: React.FC = () => {
  return (
    <section id="areas" className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#14B8A6]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider">
              Hyperlocal Dispatch Across Kakinada
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Neighborhoods We Serve in Kakinada, AP
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Our mobile HVAC vans are stationed near Bhanugudi Junction and Sarpavaram for rapid
              doorstep arrival across residential colonies, apartments, clinics, and commercial hubs.
            </p>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7]">
              <Clock className="w-4 h-4 text-[#14B8A6]" />
              <span>Select your locality for dedicated dispatch info</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-3">
              {LOCALITIES.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl border bg-[#F8FAFC] hover:bg-white text-[#0F172A] border-slate-200 hover:border-[#0284C7] hover:shadow-sm transition-all"
                >
                  <MapPin className="w-4 h-4 shrink-0 text-[#0284C7] group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block text-sm font-bold leading-tight group-hover:text-[#0284C7]">
                      {area.name}
                    </span>
                    <span className="block text-[11px] text-[#475569]">
                      ETA ~{area.eta} • {area.landmark}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
