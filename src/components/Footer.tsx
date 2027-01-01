import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import {
  SITE_CONFIG,
  UNIQUE_FOOTER_SERVICES,
  buildWhatsAppUrl,
} from '@/data/siteData';
import { getLocalBacklinks } from '@/lib/backlinks';

export const Footer: React.FC = () => {
  const backlinks = getLocalBacklinks();
  const whatsappFooterUrl = buildWhatsAppUrl(
    'Hello Inti Tarun Services! I have a question regarding AC repair or service in Kakinada.'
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
                  alt="Inti Tarun Services AC Repair Kakinada Logo"
                  width={112}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white tracking-tight">
                  {SITE_CONFIG.businessName}
                </span>
                <span className="block text-xs text-[#38BDF8] font-medium">
                  {SITE_CONFIG.brandName} • {SITE_CONFIG.domainDisplay}
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              {SITE_CONFIG.businessModelSummary}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={whatsappFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold transition-colors"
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
                <Link href="/#how-it-works" className="hover:text-[#38BDF8] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-[#38BDF8] transition-colors">
                  Packages &amp; Maintenance
                </Link>
              </li>
              <li>
                <Link href="/#areas" className="hover:text-[#38BDF8] transition-colors">
                  Service Coverage
                </Link>
              </li>
              <li>
                <Link href="/#booking" className="hover:text-[#38BDF8] transition-colors">
                  Request Technician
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

          {/* Unique AC & HVAC Services List */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              AC &amp; HVAC Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs text-slate-300">
              {UNIQUE_FOOTER_SERVICES.map((srv) => (
                <li key={srv.slug}>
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
              Contact &amp; Coverage
            </h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-1" />
                <span>{SITE_CONFIG.serviceCoverage}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-white transition-colors font-semibold"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{SITE_CONFIG.workingHours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            {backlinks.length > 0 && (
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Related Repair Sites
                </h4>
                <ul className="space-y-2 text-xs">
                  {backlinks.map((site) => (
                    <li key={site.url}>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener"
                        title={site.description || undefined}
                        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#38BDF8] font-medium transition-colors"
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

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.businessName} (
            {SITE_CONFIG.domainDisplay}). All rights reserved.
          </p>
          <p>Independent Technician Referral &amp; Coordination • Kakinada, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
};
