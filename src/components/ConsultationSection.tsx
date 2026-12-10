import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import {
  APPLE_EASE,
  GlowGlassCard,
  Reveal,
  SPRING_SNAPPY,
} from './MotionPrimitives';

interface ConsultationSectionProps {
  prefilledSubject: string;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  division: string;
  areaScale: string;
  brief: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  brief?: string;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  prefilledSubject,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    division: 'Architectural Consultancy (Commercial / Residential)',
    areaScale: '',
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        brief: `Inquiry regarding: ${prefilledSubject}. `,
      }));
      setSubmittedRef(null);
    }
  }, [prefilledSubject]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.brief.trim() || form.brief.trim().length < 15) {
      nextErrors.brief =
        'Please provide a brief project or specification overview (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refCode = `EC-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(refCode);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${submittedRef ?? 'New Brief'}] ${form.division} — ${form.fullName}`
    );
    const body = encodeURIComponent(
      `Client Name: ${form.fullName}\nOrganization: ${
        form.organization || 'Individual'
      }\nPhone: ${form.phone}\nEmail: ${form.email}\nDivision: ${
        form.division
      }\nApproximate Scope / Area: ${
        form.areaScale || 'To be discussed'
      }\n\nProject Brief:\n${form.brief}`
    );
    return `mailto:${COMPANY_INFO.office.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="pt-8 pb-20 lg:pt-10 lg:pb-24 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Studio Location & Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-6">
            <GlowGlassCard
              lift={false}
              className="apple-glass arch-frame rounded-3xl p-6 sm:p-7"
            >
              <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2.5">
                Commission &amp; Studio Desk
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                Initiate an architectural or booking consultation
              </h2>
              <p className="mt-3 text-base text-zinc-300 leading-relaxed">
                Visit our Planners Tower studio in Bangla Motor for custom
                architectural commissions, apartment bookings (Edifice Primus
                &amp; Edifice-01), or resort investment inquiries.
              </p>
            </GlowGlassCard>

            <GlowGlassCard
              lift={false}
              className="apple-glass-strong arch-frame rounded-3xl p-6 space-y-5"
            >
              <div className="flex items-start gap-3.5">
                <MapPin
                  size={18}
                  className="text-[#FF6B47] shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-xs font-mono text-zinc-400 mb-0.5">
                    Corporate Studio Address
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {COMPANY_INFO.office.floor}, {COMPANY_INFO.office.building}
                  </p>
                  <p className="text-sm text-zinc-300">
                    {COMPANY_INFO.office.area}, {COMPANY_INFO.office.city},{' '}
                    {COMPANY_INFO.office.country}
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {COMPANY_INFO.office.coordinates}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-start gap-3.5">
                <Phone size={18} className="text-[#FF6B47] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-mono text-zinc-400">
                    Direct Telephones
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.principal.phoneRaw}`}
                    className="block font-mono text-sm font-semibold text-white hover:text-[#FF6B47] transition-colors"
                  >
                    Consultancy Mobile: {COMPANY_INFO.principal.phoneDisplay}
                  </a>
                  <p className="font-mono text-xs font-medium text-zinc-300">
                    Office Desk (PH): {COMPANY_INFO.office.landline}
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.principal.developmentHotline.replace(/\s+/g, '')}`}
                    className="block font-mono text-xs font-medium text-zinc-300 hover:text-[#FF6B47] transition-colors"
                  >
                    Development Hotline:{' '}
                    {COMPANY_INFO.principal.developmentHotline}
                  </a>
                  <p className="pt-0.5 text-xs text-zinc-400">
                    {COMPANY_INFO.office.hours}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-start gap-3.5">
                <Mail size={18} className="text-[#FF6B47] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-mono text-zinc-400">
                    Electronic Mail
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.office.email}`}
                    className="block text-sm font-semibold text-white hover:text-[#FF6B47] transition-colors"
                  >
                    {COMPANY_INFO.office.email}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.principal.personalEmail}`}
                    className="block text-xs text-zinc-300 hover:text-[#FF6B47] transition-colors"
                  >
                    Principal Direct: {COMPANY_INFO.principal.personalEmail}
                  </a>
                </div>
              </div>
            </GlowGlassCard>
          </Reveal>

          {/* Right Column: Validated Consultation Brief Form */}
          <Reveal
            delay={0.1}
            className="lg:col-span-7 apple-glass-strong arch-frame rounded-3xl p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="brief-submitted"
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: APPLE_EASE }}
                  className="py-6 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={24}
                      className="text-[#FF6B47] shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="font-mono text-xs text-[#FF6B47] font-semibold">
                        Brief Logged · Ref {submittedRef}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-white mt-1">
                        Consultation brief prepared
                      </h3>
                      <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                        Thank you, {form.fullName}. Your inquiry details for{' '}
                        <span className="font-medium text-white">
                          {form.division}
                        </span>{' '}
                        are ready. Send this formatted brief directly via your
                        email client to our Planners Tower desk or reach us on{' '}
                        <span className="font-mono font-medium text-white">
                          {COMPANY_INFO.principal.phoneDisplay}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 text-xs font-mono text-zinc-200 space-y-1.5">
                    <p>Client: {form.fullName}</p>
                    <p>Phone: {form.phone}</p>
                    <p>Email: {form.email}</p>
                    <p>Scope: {form.areaScale || 'Standard Feasibility'}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors"
                    >
                      <Send size={14} />
                      Dispatch via Email Client
                    </motion.a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white border border-white/20 rounded-full transition-colors cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="brief-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="e.g. Tariqul Islam"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#FF8566]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Organization / Landowner (Optional)
                      </label>
                      <input
                        id="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm({ ...form, organization: e.target.value })
                        }
                        placeholder="Company or Private Client"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#FF8566]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#FF8566]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="division"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Practice Division / Project
                      </label>
                      <select
                        id="division"
                        value={form.division}
                        onChange={(e) =>
                          setForm({ ...form, division: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-white bg-[#131722] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      >
                        <option>
                          Architectural Consultancy (Commercial / Residential)
                        </option>
                        <option>
                          Edifice Development Ltd. (Primus / Genesis / Edifice-01
                          Booking)
                        </option>
                        <option>
                          Buruz Bay Hotel &amp; Resort (Hospitality &amp;
                          Masterplan)
                        </option>
                        <option>
                          Structural, RAJUK Approval &amp; Supervision
                        </option>
                        <option>
                          Edifice Home Appliances (Specification / Supply)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="areaScale"
                        className="block text-xs font-semibold text-zinc-200 mb-1.5"
                      >
                        Site Location / Approximate Area
                      </label>
                      <input
                        id="areaScale"
                        type="text"
                        value={form.areaScale}
                        onChange={(e) =>
                          setForm({ ...form, areaScale: e.target.value })
                        }
                        placeholder="e.g. Shagufta, 5 Katha / 2,800 sq. ft."
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief"
                      className="block text-xs font-semibold text-zinc-200 mb-1.5"
                    >
                      Project or Specification Brief *
                    </label>
                    <textarea
                      id="brief"
                      rows={4}
                      value={form.brief}
                      onChange={(e) =>
                        setForm({ ...form, brief: e.target.value })
                      }
                      placeholder="Outline your site context, timeline, unit preference, or appliance requirement..."
                      className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-xl focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
                    />
                    {errors.brief && (
                      <p className="mt-1 text-xs text-[#FF8566]">
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-zinc-400">
                      All project inquiries are reviewed directly by our Dhaka
                      studio.
                    </p>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_10px_26px_-8px_rgba(217,74,39,0.8)]"
                    >
                      Prepare Consultation Brief
                      <Send size={15} />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
