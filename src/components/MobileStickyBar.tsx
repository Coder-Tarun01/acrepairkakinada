'use client';

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';

export const MobileStickyBar: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Inti Tarun Services! I need AC repair/service in Kakinada.'
  );

  return (
    <div
      aria-label="Quick Mobile Contact Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.1)]"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0B192C] text-white font-bold text-sm shadow-sm active:scale-[0.98] transition-transform"
        >
          <Phone className="w-4 h-4 text-[#38BDF8]" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0F766E] text-white font-bold text-sm shadow-sm active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Request</span>
        </a>
      </div>
    </div>
  );
};
