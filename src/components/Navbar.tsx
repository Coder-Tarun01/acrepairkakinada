'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Phone, MessageCircle, Clock, Users } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Packages & Maintenance', href: '/#pricing' },
  { label: 'Service Areas', href: '/#areas' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappQuickUrl = buildWhatsAppUrl(
    'Hello Inti Tarun Services! I would like to request a local AC technician in Kakinada.'
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#0B192C] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs font-medium tracking-wide">
          <div className="flex items-center gap-2 text-center">
            <span className="inline-block w-2 h-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
            <span>
              {SITE_CONFIG.businessName} — AC Technician Referral in Kakinada
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#38BDF8]" />
              Independent Local Technicians
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
              {SITE_CONFIG.workingHours}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Glassmorphic Navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80'
            : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label={`${SITE_CONFIG.businessName} — ${SITE_CONFIG.brandName} Home`}
          >
            <div className="w-14 h-10 rounded-xl bg-black overflow-hidden flex items-center justify-center shadow-md shadow-slate-900/15 ring-1 ring-slate-900/10 group-hover:scale-105 transition-transform shrink-0">
              <Image
                src="/my logo.png"
                alt="Inti Tarun Services AC Repair Kakinada Logo"
                width={112}
                height={80}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A]">
                AC Repair <span className="text-[#0369A1]">Kakinada</span>
              </span>
              <span className="block text-[11px] font-medium text-[#475569] tracking-wide">
                By {SITE_CONFIG.businessName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-5 flex-nowrap">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] xl:text-sm font-semibold text-[#475569] hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2 xl:gap-3 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-[#0F172A] text-[13px] xl:text-sm font-semibold hover:border-[#0369A1] hover:text-[#0369A1] transition-colors shadow-xs whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#0369A1] shrink-0" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-[13px] xl:text-sm font-semibold shadow-sm shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">WhatsApp Request</span>
              <span className="xl:hidden">WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-slate-50 hover:text-[#0369A1]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#0F172A]"
              >
                <Phone className="w-4 h-4 text-[#0369A1]" />
                Call Now
              </a>
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
