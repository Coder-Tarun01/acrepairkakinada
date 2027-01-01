'use client';

import React from 'react';
import { Check, ArrowRight, MessageCircle } from 'lucide-react';
import { PACKAGE_TIERS, buildWhatsAppUrl } from '@/data/siteData';
import { triggerBookingSelection } from '@/components/ServicesShowcase';

export const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0369A1] text-xs font-bold uppercase tracking-wider mb-3">
            Common Service Requests
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Discuss Pricing Directly With the Technician
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569]">
            Every AC unit and fault is different. Share your details on WhatsApp or call to connect
            with an independent local AC technician and confirm charges upfront.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGE_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            const whatsappUrl = buildWhatsAppUrl(
              `Hello Inti Tarun Services! I would like to ask about ${tier.name} in Kakinada.`
            );
            return (
              <div
                key={tier.id}
                className={`w-full relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-[#0B192C] text-white shadow-2xl shadow-[#0B192C]/20 border border-[#0EA5E9]/40'
                    : 'bg-white text-[#0F172A] border border-slate-200 shadow-sm hover:shadow-lg'
                }`}
              >
                {tier.badge && (
                  <span
                    className={`self-start px-3 py-1 rounded-full text-xs font-bold tracking-wide mb-4 ${
                      isHighlighted
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#0284C7]/10 text-[#0369A1]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                )}

                <div>
                  <h3
                    className={`text-xl font-extrabold ${
                      isHighlighted ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div className="mt-6 pb-6 border-b border-current/10">
                    <span
                      className={`block text-2xl sm:text-3xl font-extrabold tracking-tight ${
                        isHighlighted ? 'text-[#38BDF8]' : 'text-[#0369A1]'
                      }`}
                    >
                      {tier.quoteLabel}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-medium ${
                        isHighlighted ? 'text-slate-300' : 'text-[#475569]'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            isHighlighted
                              ? 'bg-[#14B8A6]/20 text-[#14B8A6]'
                              : 'bg-[#0F766E]/10 text-[#0F766E]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                        <span className={isHighlighted ? 'text-slate-200' : 'text-[#475569]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => triggerBookingSelection({ service: tier.bookingService })}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#0369A1] hover:bg-[#075985] text-white shadow-lg shadow-[#0284C7]/25'
                        : 'bg-[#0B192C] hover:bg-[#0369A1] text-white'
                    }`}
                  >
                    <span>Request {tier.name.split(' ')[0]} Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      isHighlighted
                        ? 'border-white/25 text-slate-100 hover:bg-white/10'
                        : 'border-slate-300 text-[#475569] hover:border-[#0F766E] hover:text-[#0F766E]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
