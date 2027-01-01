'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Clock,
  AlertCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  AC_TYPES,
  ALL_15_SERVICES,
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

interface PreparedRequest {
  fullName: string;
  cleanPhone: string;
  area: string;
  acType: string;
  service: string;
  timeSlot: string;
  whatsappUrl: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  defaultService,
  defaultArea,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(defaultArea || 'Kakinada');
  const [acType, setAcType] = useState<string>(AC_TYPES[0]);
  const [service, setService] = useState(defaultService || ALL_15_SERVICES[5].label);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedRequest | null>(null);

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
        setPrepared(null);
      }
      if (customEvent.detail?.area) {
        setArea(customEvent.detail.area);
        setPrepared(null);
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

  const buildRequestWhatsAppLink = (cleanPhone: string, cleanArea: string) => {
    const lines = [
      '*AC Service Request – Inti Tarun Services (Kakinada)*',
      `Name: ${fullName.trim()}`,
      `Phone: +91 ${cleanPhone}`,
      `Location: ${cleanArea}`,
      `AC Type: ${acType}`,
      `Service Needed: ${service}`,
      `Preferred Time: ${timeSlot}`,
    ];
    return buildWhatsAppUrl(lines.join('\n'));
  };

  const prepareRequestData = (cleanPhone: string): PreparedRequest => {
    const cleanArea = area.trim() || 'Kakinada';
    return {
      fullName: fullName.trim(),
      cleanPhone,
      area: cleanArea,
      acType,
      service,
      timeSlot,
      whatsappUrl: buildRequestWhatsAppLink(cleanPhone, cleanArea),
    };
  };

  const handlePrepareRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const { valid, cleanPhone } = validate();
    if (!valid) return;
    setPrepared(prepareRequestData(cleanPhone));
  };

  const handleDirectWhatsApp = () => {
    const { valid, cleanPhone } = validate();
    if (!valid) return;
    const req = prepareRequestData(cleanPhone);
    setPrepared(req);
    window.open(req.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#F8FAFC] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0369A1] text-xs font-bold uppercase tracking-wider">
              WhatsApp Service Request
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Request an AC Technician in Kakinada
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              This is a WhatsApp-based request form. Submitting prepares your prefilled message—it
              does not send anything automatically until you tap to send it on WhatsApp or call us
              directly.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Availability-Based Coordination
                  </h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Inquiry hours: {SITE_CONFIG.workingHours}. Visits depend on independent local
                    technician availability.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#0284C7]/10 text-[#0369A1] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Discuss Charges Directly First
                  </h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Confirm inspection fees, repair scope, and spare parts directly with the
                    independent technician before approving any work.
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
                    className="inline-flex items-center gap-2 text-base font-extrabold text-white hover:text-[#38BDF8] transition-colors"
                  >
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 p-6 sm:p-8 lg:p-10">
              {prepared ? (
                <div className="text-center py-6 space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center mx-auto">
                    <MessageCircle className="w-9 h-9" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0F172A]">
                      Your Service Request Is Ready!
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                      Tap below to send your service details via WhatsApp. We&apos;ll connect you
                      with an available local AC technician once we receive your request.
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-5 text-left grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="block text-xs text-slate-600">Name</span>
                      <span className="font-bold text-[#0F172A]">{prepared.fullName}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-600">Phone</span>
                      <span className="font-bold text-[#0F172A]">+91 {prepared.cleanPhone}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-600">Service</span>
                      <span className="font-bold text-[#0F172A]">{prepared.service}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-600">AC System Type</span>
                      <span className="font-bold text-[#0F172A]">{prepared.acType}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-600">Location</span>
                      <span className="font-bold text-[#0F172A]">{prepared.area}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-600">Preferred Time</span>
                      <span className="font-bold text-[#0F172A]">{prepared.timeSlot}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                    <a
                      href={prepared.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Request on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Edit Request Details</span>
                    </button>
                  </div>

                  <p className="text-xs text-slate-600">
                    Or call{' '}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-bold text-[#0369A1] hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{' '}
                    to share these details by phone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePrepareRequest} noValidate className="space-y-5">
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
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-200 focus:border-[#0369A1]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-700 font-medium">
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
                        <span className="absolute left-3.5 text-sm font-semibold text-slate-600 select-none">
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
                          placeholder="Enter 10-digit mobile"
                          className={`w-full pl-12 pr-4 py-3 rounded-xl bg-[#F8FAFC] border text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 ${
                            errors.phone
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0369A1]'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-700 font-medium">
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
                        Location in Kakinada
                      </label>
                      <input
                        id="booking-area"
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="Enter your area or landmark in Kakinada"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
                      />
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
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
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
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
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
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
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
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0284C7]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Prepare WhatsApp Request</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleDirectWhatsApp}
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0F766E]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>Send Request on WhatsApp</span>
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
