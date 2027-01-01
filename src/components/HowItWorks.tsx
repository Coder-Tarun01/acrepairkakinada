import React from 'react';
import { MessageCircle, UserCheck, Handshake } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, SITE_CONFIG } from '@/data/siteData';

const STEP_ICONS = [MessageCircle, UserCheck, Handshake];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-14 sm:py-20 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0369A1] text-xs font-bold uppercase tracking-wider mb-3">
            Simple Referral Process
          </span>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight"
          >
            How {SITE_CONFIG.businessName} Connects You
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            {SITE_CONFIG.businessName} is a local AC technician referral and coordination service
            in Kakinada—not a physical repair shop or in-house repair company. Here is how requesting
            an AC technician in Kakinada works:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-[#38BDF8] flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-extrabold text-[#0369A1]/30 tracking-tight">
                    {item.step}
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
