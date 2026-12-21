import { Check, Copy, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_CONFIG, SERVICES, type ServiceId } from '../data/siteConfig';

interface ContactSectionProps {
  selectedService: ServiceId | '';
  onServiceChange: (service: ServiceId | '') => void;
}

interface FormValues {
  name: string;
  email: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const DRAFT_KEY = 'pixelpave_inquiry_draft_v1';

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormValues>;
        return {
          name: parsed.name ?? '',
          email: parsed.email ?? '',
          service: parsed.service ?? '',
          timeline: parsed.timeline ?? 'Flexible',
          message: parsed.message ?? '',
        };
      }
    } catch {
      // ignore storage errors
    }
    return {
      name: '',
      email: '',
      service: '',
      timeline: 'Flexible',
      message: '',
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | 'brief' | null>(null);

  // Sync external service selection (from service cards or portfolio lightbox)
  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmitted(null);
    }
  }, [selectedService]);

  // Persist local draft
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      // ignore storage errors
    }
  }, [values]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      next.service = 'Please choose a service category.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share a brief note about your project (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted({ ...values });
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  };

  const serviceTitle =
    SERVICES.find((s) => s.id === (submitted?.service || values.service))?.title ??
    'Creative Services';

  const formattedBrief = (data: FormValues) =>
    [
      `New Project Inquiry — ${BRAND_CONFIG.name}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${SERVICES.find((s) => s.id === data.service)?.title ?? data.service}`,
      `Timeline: ${data.timeline}`,
      '',
      'Project Brief:',
      data.message,
    ].join('\n');

  const copyText = async (text: string, field: 'email' | 'whatsapp' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((curr) => (curr === field ? null : curr)), 1800);
    } catch {
      // ignore clipboard restriction
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({ name: '', email: '', service: '', timeline: 'Flexible', message: '' });
    onServiceChange('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-[rgba(203,213,255,0.09)] bg-[#060A18] relative"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Headline + placeholder contact channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#B794FF] mb-3">Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F4F6FC] leading-[1.08]">
                {BRAND_CONFIG.contactHeading}
              </h2>
              <p className="mt-4 text-base text-[#A7B3CC] leading-relaxed">
                {BRAND_CONFIG.contactSubheading}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[rgba(203,213,255,0.1)]">
              {/* Email contact */}
              <div className="pt-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#111831] border border-[rgba(203,213,255,0.12)] flex items-center justify-center shrink-0 text-[#B794FF]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#9AA8C7]">Email Contact</div>
                    <a
                      href={`mailto:${BRAND_CONFIG.contactPlaceholders.email}`}
                      className="font-medium text-[#F4F6FC] hover:text-[#C4B5FD] text-sm sm:text-base truncate block transition-colors"
                    >
                      {BRAND_CONFIG.contactPlaceholders.email}
                    </a>
                    <div className="text-xs text-[#7E8CA8] mt-0.5">
                      {BRAND_CONFIG.contactPlaceholders.emailNote}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(BRAND_CONFIG.contactPlaceholders.email, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0 px-3 py-2 rounded-lg border border-[rgba(203,213,255,0.14)] text-xs font-medium text-[#D1D9EE] hover:text-white hover:bg-white/5 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B794FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone & WhatsApp contact */}
              <div className="pt-4 border-t border-[rgba(203,213,255,0.08)] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#111831] border border-[rgba(203,213,255,0.12)] flex items-center justify-center shrink-0 text-[#B794FF]">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#9AA8C7]">Phone &amp; WhatsApp</div>
                    <a
                      href={BRAND_CONFIG.contactPlaceholders.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#F4F6FC] hover:text-[#C4B5FD] text-sm sm:text-base font-mono tabular-nums block transition-colors"
                    >
                      {BRAND_CONFIG.contactPlaceholders.whatsappDisplay}
                    </a>
                    <div className="text-xs text-[#7E8CA8] mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <a
                        href={BRAND_CONFIG.contactPlaceholders.phoneHref}
                        className="inline-flex items-center gap-1 hover:text-[#D1D9EE] transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        Call
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        href={BRAND_CONFIG.contactPlaceholders.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#D1D9EE] transition-colors"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(BRAND_CONFIG.contactPlaceholders.whatsappDisplay, 'whatsapp')}
                  aria-label="Copy phone and WhatsApp number"
                  className="shrink-0 px-3 py-2 rounded-lg border border-[rgba(203,213,255,0.14)] text-xs font-medium text-[#D1D9EE] hover:text-white hover:bg-white/5 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedField === 'whatsapp' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B794FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(203,213,255,0.08)] text-sm text-[#9AA8C7] space-y-1">
              <p>{BRAND_CONFIG.contactPlaceholders.responseWindow}</p>
              <p className="text-[#7E8CA8] text-xs">
                {BRAND_CONFIG.contactPlaceholders.availability}
              </p>
            </div>
          </div>

          {/* Right column: Inquiry form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B1124] border border-[rgba(203,213,255,0.12)] p-6 sm:p-9">
            {submitted ? (
              <div className="space-y-6">
                <div className="w-11 h-11 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center text-[#B794FF]">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F4F6FC]">
                    Brief prepared for {submitted.name}.
                  </h3>
                  <p className="mt-2 text-sm text-[#A7B3CC] leading-relaxed">
                    Your inquiry for <span className="text-[#F4F6FC] font-medium">{serviceTitle}</span> is formatted and ready. Send it directly via WhatsApp or email, or copy the brief below.
                  </p>
                </div>

                <div className="rounded-xl bg-[#060A18] border border-[rgba(203,213,255,0.1)] p-4 font-mono text-xs text-[#CBD5E8] whitespace-pre-wrap leading-relaxed">
                  {formattedBrief(submitted)}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`${BRAND_CONFIG.contactPlaceholders.whatsappHref}?text=${encodeURIComponent(formattedBrief(submitted))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BRAND_CONFIG.contactPlaceholders.email}?subject=${encodeURIComponent(`PixelPave Inquiry — ${serviceTitle}`)}&body=${encodeURIComponent(formattedBrief(submitted))}`}
                    className="min-h-[44px] px-5 py-2.5 rounded-lg border border-[rgba(203,213,255,0.18)] text-[#F4F6FC] hover:bg-white/5 text-sm font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(formattedBrief(submitted), 'brief')}
                    className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[rgba(203,213,255,0.14)] text-[#D1D9EE] hover:text-white hover:bg-white/5 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedField === 'brief' ? (
                      <>
                        <Check className="w-4 h-4 text-[#B794FF]" />
                        Brief Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Brief
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium text-[#A7B3CC] hover:text-white transition-colors cursor-pointer"
                  >
                    Start Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#D1D9EE] mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full min-h-[46px] px-4 rounded-lg bg-[#060A18] border text-sm text-[#F4F6FC] placeholder:text-[#64748B] transition-colors ${
                        errors.name
                          ? 'border-rose-400/80'
                          : 'border-[rgba(203,213,255,0.14)] focus:border-[#9D6BFF]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-300" role="alert">
                        Error: {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#D1D9EE] mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full min-h-[46px] px-4 rounded-lg bg-[#060A18] border text-sm text-[#F4F6FC] placeholder:text-[#64748B] transition-colors ${
                        errors.email
                          ? 'border-rose-400/80'
                          : 'border-[rgba(203,213,255,0.14)] focus:border-[#9D6BFF]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-300" role="alert">
                        Error: {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-medium text-[#D1D9EE] mb-2">
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => {
                        const val = e.target.value as ServiceId | '';
                        setValues((v) => ({ ...v, service: val }));
                        onServiceChange(val);
                        if (errors.service) setErrors((err) => ({ ...err, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className={`w-full min-h-[46px] px-4 rounded-lg bg-[#060A18] border text-sm text-[#F4F6FC] transition-colors ${
                        errors.service
                          ? 'border-rose-400/80'
                          : 'border-[rgba(203,213,255,0.14)] focus:border-[#9D6BFF]'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.index}. {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-rose-300" role="alert">
                        Error: {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-timeline" className="block text-sm font-medium text-[#D1D9EE] mb-2">
                      Preferred Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      value={values.timeline}
                      onChange={(e) => setValues((v) => ({ ...v, timeline: e.target.value }))}
                      className="w-full min-h-[46px] px-4 rounded-lg bg-[#060A18] border border-[rgba(203,213,255,0.14)] focus:border-[#9D6BFF] text-sm text-[#F4F6FC] transition-colors"
                    >
                      <option value="Flexible">Flexible</option>
                      <option value="Within 1 week">Within 1 week</option>
                      <option value="1–2 weeks">1–2 weeks</option>
                      <option value="Within a month">Within a month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#D1D9EE] mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder="Share your goals, deliverables needed (e.g., number of slides, Instagram posts, resume format), and any reference links..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-lg bg-[#060A18] border text-sm text-[#F4F6FC] placeholder:text-[#64748B] resize-y transition-colors ${
                      errors.message
                        ? 'border-rose-400/80'
                        : 'border-[rgba(203,213,255,0.14)] focus:border-[#9D6BFF]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      Error: {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#7E8CA8]">
                    Your draft stays saved locally in your browser until submitted.
                  </p>
                  <button
                    type="submit"
                    className="min-h-[46px] px-7 py-3 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Project Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
