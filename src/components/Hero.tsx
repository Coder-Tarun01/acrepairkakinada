import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  Wind,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';

export const Hero: React.FC = () => {
  const whatsappQuoteUrl = buildWhatsAppUrl(
    'Hello Inti Tarun Services! I need AC repair or service in Kakinada. Please help connect me with an available local technician.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B192C] text-white pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Architectural Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#0EA5E9]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 w-[440px] h-[440px] rounded-full bg-[#14B8A6]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs sm:text-sm font-semibold text-[#38BDF8]">
              <MapPin className="w-4 h-4 text-[#14B8A6]" />
              <span>{SITE_CONFIG.businessName} • Kakinada Technician Referral</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
              AC Repair in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#14B8A6]">
                Kakinada
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Need reliable AC service in Kakinada?{' '}
              <strong className="text-white font-semibold">{SITE_CONFIG.businessName}</strong>{' '}
              connects you with independent local AC technicians for Split, Window, and Inverter AC
              repair, foam-jet cleaning, installation, and maintenance. Discuss pricing directly
              before any work begins.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/#booking"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-base shadow-lg shadow-[#0284C7]/25 transition-all hover:-translate-y-0.5"
              >
                <span>Request AC Service</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={whatsappQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-base shadow-lg shadow-[#0F766E]/25 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Request</span>
              </a>
            </div>

            {/* Direct Phone & Referral Note */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#38BDF8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <div className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                <span>Independent Local Technicians</span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                <span>Direct Quote Before Work</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Priority Next/Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-white/15 to-white/5 border border-white/15 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-900">
                <Image
                  src="/hero-living-room.jpg"
                  alt="Living room in Kakinada cooled by a wall-mounted split inverter air conditioner"
                  width={1152}
                  height={864}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/70 via-transparent to-[#0B192C]/20"
                />

                {/* Top-Left Informational Badge */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0B192C]/85 backdrop-blur-md border border-white/20 shadow-xl">
                  <div className="w-8 h-8 rounded-xl bg-[#14B8A6]/20 flex items-center justify-center text-[#14B8A6]">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">
                      Split, Window &amp; Inverter ACs
                    </p>
                    <p className="text-[11px] text-slate-200">
                      Repair, cleaning &amp; maintenance requests
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Informational Badge */}
                <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-xl">
                  <div className="w-8 h-8 rounded-xl bg-[#0284C7]/10 flex items-center justify-center text-[#0369A1]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A] leading-tight">
                      No Physical Repair Shop
                    </p>
                    <p className="text-[11px] text-[#475569]">
                      WhatsApp referral coordination only
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
