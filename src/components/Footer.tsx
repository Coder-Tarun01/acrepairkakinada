import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import {
  ALL_15_SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/data/siteData';
import { getLocalBacklinks } from '@/lib/backlinks';

export const Footer: React.FC = () => {
  const backlinks = getLocalBacklinks();
  const whatsappFooterUrl = buildWhatsAppUrl(
    'Hello AC Repair Kakinada! I have a question regarding AC service in Kakinada.'
  );

  return (
    <footer className="bg-[#0B192C] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-14 h-10 rounded-xl bg-black border border-white/15 overflow-hidden flex items-center justify-center shrink-0">
                <Image
                  src="/my logo.png"
                  alt="AC Repair Kakinada Logo"
                  width={112}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white tracking-tight">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-xs text-[#38BDF8] font-medium">
                  {SITE_CONFIG.domainDisplay}
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Kakinada&apos;s trusted residential and commercial air conditioning &amp; HVAC
              partner. Certified multi-brand repair, foam-jet cleaning, vacuum-tested
              installation, and annual maintenance contracts all over Kakinada.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call AC Repair Kakinada"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-[#38BDF8] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/#why-us" className="hover:text-[#38BDF8] transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-[#38BDF8] transition-colors">
                  Packages &amp; AMC
                </Link>
              </li>
              <li>
                <Link href="/#areas" className="hover:text-[#38BDF8] transition-colors">
                  Service Coverage
                </Link>
              </li>
              <li>
                <Link href="/#booking" className="hover:text-[#38BDF8] transition-colors">
                  Book Technician
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#38BDF8] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#38BDF8] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#38BDF8] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Complete 15 Services List */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              All 15 AC &amp; HVAC Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs text-slate-400">
              {ALL_15_SERVICES.map((srv) => (
                <li key={srv.label}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="hover:text-[#38BDF8] transition-colors"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Coverage & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Service Coverage
            </h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-1" />
                <span>{SITE_CONFIG.serviceCoverage}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{SITE_CONFIG.workingHours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            {backlinks.length > 0 && (
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Our Appliance Repair Sites
                </h4>
                <ul className="space-y-2 text-xs">
                  {backlinks.map((site) => (
                    <li key={site.url}>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener"
                        title={site.description || undefined}
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#38BDF8] font-medium transition-colors"
                      >
                        <span>{site.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 text-[#14B8A6]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domainDisplay}).
            All rights reserved.
          </p>
          <p>Serving All Over Kakinada, Andhra Pradesh • Residential &amp; Commercial HVAC</p>
        </div>
      </div>
    </footer>
  );
};
