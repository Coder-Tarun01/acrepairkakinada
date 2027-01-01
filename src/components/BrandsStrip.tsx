import React from 'react';
import { BRANDS } from '@/data/siteData';

export const BrandsStrip: React.FC = () => {
  const repeatedBrands = [...BRANDS, ...BRANDS];

  return (
    <section
      aria-label="AC and HVAC Brands Supported for Service Requests"
      className="py-10 bg-white border-y border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#475569]">
          Independent Multi-Brand Service Requests (Not an Authorized Brand Center)
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />
        <div className="animate-marquee flex items-center gap-4 sm:gap-6">
          {repeatedBrands.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="px-6 py-3 rounded-xl border border-slate-200/70 bg-[#F8FAFC] text-slate-600 hover:text-[#0369A1] hover:border-[#0284C7]/40 hover:bg-white transition-all duration-200 shrink-0"
            >
              <span className="text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
