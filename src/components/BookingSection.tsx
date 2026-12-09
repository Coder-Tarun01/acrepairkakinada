'use client';

import React, { useState, useEffect } from 'react';
import {
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  AC_TYPES,
  ALL_15_SERVICES,
  LOCALITIES,
  SITE_CONFIG,
  TIME_SLOTS,
  buildWhatsAppUrl,
} from '@/data/siteData';

interface BookingSectionProps {
  defaultService?: string;
  defaultArea?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
}

interface ConfirmedBooking {
  referenceId: string;
  fullName: string;
  phone: string;
  area: string;
  acType: string;
  service: string;
  timeSlot: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  defaultService,
  defaultArea,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(defaultArea || LOCALITIES[1].name);
  const [acType, setAcType] = useState<string>(AC_TYPES[0]);
  const [service, setService] = useState(defaultService || ALL_15_SERVICES[5].label);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultArea) {
      setArea(defaultArea);
    }
  }, [defaultArea]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service');
    const paramArea = params.get('area');
    if (paramService) setService(paramService);
    if (paramArea) setArea(paramArea);

    const handleCustomSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ service?: string; area?: string }>;
      if (customEvent.detail?.service) {
        setService(customEvent.detail.service);
        setConfirmed(null);
      }
      if (customEvent.detail?.area) {
        setArea(customEvent.detail.area);
        setConfirmed(null);
      }
    };

    window.addEventListener('acrepair:select-booking', handleCustomSelect);
    return () => window.removeEventListener('acrepair:select-booking', handleCustomSelect);
  }, []);

  const normalizeIndianPhone = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  };

  const validate = (): { valid: boolean; cleanPhone: string } => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).';
    }
    setErrors(nextErrors);
    return { valid: Object.keys(nextErrors).length === 0, cleanPhone };
  };

  const buildBookingWhatsAppLink = (cleanPhone: string, refId?: string) => {
    const lines = [
      '*New AC Service Request – AC Repair Kakinada*',
      refId ? `Ref ID: ${refId}` : null,
      `Name: ${fullName.trim()}`,
      `Phone: +91 ${cleanPhone}`,
      `Locality: ${area}, Kakinada`,
      `AC Type: ${acType}`,
      `Service Needed: ${service}`,
      `Preferred Slot: ${timeSlot}`,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const { valid, cleanPhone } = validate();
    if (!valid) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmed({
      referenceId: `ARK-KKD-${randomCode}`,
      fullName: fullName.trim(),
      phone: `+91 ${cleanPhone}`,
      area,
      acType,
      service,
      timeSlot,
    });
  };

  const handleWhatsAppSubmit = () => {
    const { valid, cleanPhone } = validate();
    if (!valid) return;
    const url = buildBookingWhatsAppLink(cleanPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#F8FAFC] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Trust Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-bold uppercase tracking-wider">
              Instant Doorstep Dispatch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Book Certified AC Service in 30 Seconds
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Reserve your technician online or send your request directly on WhatsApp to discuss
              your quote and schedule arrival within 5 minutes.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#14B8A6]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">60-Minute Arrival Guarantee</h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Operating daily {SITE_CONFIG.workingHours} across all Kakinada wards.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Discuss Directly &amp; Pay After Fix</h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Direct upfront estimate before work begins; UPI, cash, or card accepted after
                    completion.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#0B192C] text-white">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300">Prefer speaking directly?</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-base font-extrabold text-white hover:text-[#38BDF8] transition-colors"
                  >
                    Call Dispatch: {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 p-6 sm:p-8 lg:p-10">
              {confirmed ? (
                <div className="text-center py-6 space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/15 text-[#0F766E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-bold mb-2">
                      Booking Reference: {confirmed.referenceId}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0F172A]">
                      Booking Confirmed for {confirmed.fullName}!
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
                      Our nearest Kakinada technician is being assigned and will call you on{' '}
                      <strong className="text-[#0F172A]">{confirmed.phone}</strong> shortly to
                      confirm details.
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-5 text-left grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="block text-xs text-slate-500">Service</span>
                      <span className="font-bold text-[#0F172A]">{confirmed.service}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500">AC System Type</span>
                      <span className="font-bold text-[#0F172A]">{confirmed.acType}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500">Locality</span>
                      <span className="font-bold text-[#0F172A]">{confirmed.area}, Kakinada</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500">Preferred Slot</span>
                      <span className="font-bold text-[#0F172A]">{confirmed.timeSlot}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                    <a
                      href={buildBookingWhatsAppLink(
                        normalizeIndianPhone(confirmed.phone),
                        confirmed.referenceId
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Share Reference on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="px-6 py-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                    >
                      Book Another Service
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirmBooking} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder="e.g., Srinivas Rao"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 ${
                          errors.fullName
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-slate-200 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Phone Number (10-Digit Mobile) *
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-3.5 text-sm font-semibold text-slate-500 select-none">
                          +91
                        </span>
                        <input
                          id="booking-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={14}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                          }}
                          placeholder="98480 12345"
                          className={`w-full pl-12 pr-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 ${
                            errors.phone
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-area"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Area / Locality in Kakinada
                      </label>
                      <select
                        id="booking-area"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0284C7]"
                      >
                        {LOCALITIES.map((loc) => (
                          <option key={loc.slug} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                        <option value="Other Area in Kakinada">Other Area in Kakinada</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-ac-type"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        AC / System Type
                      </label>
                      <select
                        id="booking-ac-type"
                        value={acType}
                        onChange={(e) => setAcType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0284C7]"
                      >
                        {AC_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Select Service
                      </label>
                      <select
                        id="booking-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0284C7]"
                      >
                        {ALL_15_SERVICES.map((srv) => (
                          <option key={srv.label} value={srv.label}>
                            {srv.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-slot"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                      >
                        Preferred Time Slot
                      </label>
                      <select
                        id="booking-slot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0284C7]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0284C7]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <CalendarCheck className="w-5 h-5" />
                      <span>Confirm Booking</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#14B8A6]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>Send Details via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
