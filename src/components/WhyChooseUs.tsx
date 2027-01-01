import React from 'react';
import { MessageCircle, Handshake, Wrench, MapPin } from 'lucide-react';
import { SITE_CONFIG, VALUE_PROPS } from '@/data/siteData';

const ICONS = [MessageCircle, Handshake, Wrench, MapPin];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            Transparent Local Coordination
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Why Request Through {SITE_CONFIG.businessName}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569]">
            A straightforward way to reach an independent AC technician in Kakinada and discuss
            service scope and pricing before any work starts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PROPS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={item.title}
                className="h-full relative rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 hover:bg-white hover:shadow-lg hover:-translate-y-1 hover:border-[#0284C7]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-[#38BDF8] flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#0284C7]/10 text-[#0369A1] text-xs font-extrabold">
                    {item.metric}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
