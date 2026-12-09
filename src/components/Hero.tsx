import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  Star,
  CheckCircle2,
  Wind,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/siteData';

export const Hero: React.FC = () => {
  const whatsappQuoteUrl = buildWhatsAppUrl(
    'Hi AC Repair Kakinada! I need a direct quote for AC service/repair in Kakinada.'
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
          <div className="lg:col-span-6 space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs sm:text-sm font-semibold text-[#38BDF8]">
              <Sparkles className="w-4 h-4 text-[#14B8A6]" />
              <span>#1 Rated AC &amp; HVAC Specialists in Kakinada</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-extrabold tracking-tight leading-[1.12] text-white">
              Fast, Reliable AC Repair, Installation &amp; HVAC Services in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#14B8A6]">
                Kakinada.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Certified technicians for Split, Window, Cassette &amp; Central HVAC systems.
              Direct custom quotes, genuine spare parts, and doorstep arrival within{' '}
              <strong className="text-white font-semibold">60 minutes</strong> across Kakinada, AP.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/#booking"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold text-base shadow-lg shadow-[#0EA5E9]/30 transition-all hover:-translate-y-0.5"
              >
                <span>Book Instant Service</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={whatsappQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base backdrop-blur-sm transition-all"
              >
                <MessageCircle className="w-5 h-5 text-[#14B8A6]" />
                <span>WhatsApp Quote</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <div className="inline-flex items-center gap-1.5 font-semibold">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>4.9★ Google Rating</span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                <span>2,500+ ACs Serviced in Kakinada</span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                <span>All Brands Supported</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Priority Next/Image & Floating Glassmorphic Badges */}
          <div className="lg:col-span-6 animate-fade-in-up-delay">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-white/15 to-white/5 border border-white/15 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-900">
                <Image
                  src="/hero-living-room.jpg"
                  alt="Modern minimalist Kakinada living room cooled by a wall-mounted inverter split AC unit serviced by AC Repair Kakinada"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/70 via-transparent to-[#0B192C]/20"
                />

                {/* Top-Left Floating Status Badge */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0B192C]/80 backdrop-blur-md border border-white/20 shadow-xl">
                  <div className="w-8 h-8 rounded-xl bg-[#14B8A6]/20 flex items-center justify-center text-[#14B8A6]">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">
                      Cooling Restored in 45 Mins
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Express dispatch across Kakinada
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Floating Status Badge */}
                <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-xl">
                  <div className="w-8 h-8 rounded-xl bg-[#0284C7]/10 flex items-center justify-center text-[#0284C7]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A] leading-tight">
                      100% Gas Leak Check Included
                    </p>
                    <p className="text-[11px] text-[#475569]">
                      Certified Multi-Brand Technicians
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
