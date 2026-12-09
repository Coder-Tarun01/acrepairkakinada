'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Wrench,
  Cpu,
  Flame,
  Plug,
  ArrowDownUp,
  Thermometer,
  ShieldCheck,
  Droplets,
  Wind,
  Filter,
  Settings,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  SERVICES,
  SERVICE_TABS,
  type ServiceCategory,
  type ServiceItem,
} from '@/data/siteData';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  cpu: Cpu,
  flame: Flame,
  plug: Plug,
  'arrow-down-up': ArrowDownUp,
  thermometer: Thermometer,
  'shield-check': ShieldCheck,
  droplets: Droplets,
  wind: Wind,
  filter: Filter,
  settings: Settings,
};

export function triggerBookingSelection(detail: { service?: string; area?: string }) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('acrepair:select-booking', { detail }));
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

export const ServicesShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesTab = activeTab === 'all' || service.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.categoryLabel.toLowerCase().includes(q) ||
        service.aliases.some((alias) => alias.toLowerCase().includes(q)) ||
        service.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [activeTab, searchQuery]);

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-bold uppercase tracking-wider mb-3">
            Complete Cooling &amp; HVAC Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            AC Service in Kakinada — Repair, Installation &amp; Maintenance
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569]">
            Filter by category or search your exact requirement. Explore detailed service pages or
            book directly in seconds.
          </p>
        </div>

        {/* Category Tabs + Search Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B192C] text-white shadow-md shadow-[#0B192C]/15'
                      : 'bg-white text-[#475569] border border-slate-200 hover:border-[#0284C7] hover:text-[#0284C7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repair, foam wash, vent, PCB..."
              aria-label="Search AC and HVAC services"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0284C7]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear service search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const IconComponent = ICON_MAP[service.iconName];
              return (
                <article
                  key={service.slug}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-xl hover:shadow-slate-200/60 hover:border-[#0EA5E9]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0284C7]/10 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#14B8A6]/10 text-[#0F766E] text-xs font-bold">
                          {service.quoteLabel}
                        </span>
                        {service.badge && (
                          <span className="text-[11px] font-semibold text-[#0284C7]">
                            {service.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      {service.categoryLabel}
                    </p>
                    <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                      <Link href={`/services/${service.slug}`} className="hover:underline">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => triggerBookingSelection({ service: service.bookingValue })}
                      className="flex-1 inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#0284C7] text-[#0F172A] hover:text-white text-sm font-semibold transition-all cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/services/${service.slug}`}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#475569] hover:text-[#0284C7] transition-colors whitespace-nowrap"
                    >
                      Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-base font-semibold text-[#0F172A]">
              No matching services found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Try clearing your filter or browsing our complete service catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors"
          >
            <span>Explore Full Kakinada Service Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
