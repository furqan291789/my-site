import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND_CONTACT } from '../data/catalog';

interface FormValues {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  subject: 'Order Inquiry',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter your phone or email.';
    }
    if (!data.message.trim() || data.message.trim().length < 8) {
      next.message = 'Please enter a short message (at least 8 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const encoded = encodeURIComponent(
      `Assalam-o-Alaikum DEA Gold Industries,\n\nName: ${values.name.trim()}\nContact: ${values.phone.trim()}\nTopic: ${values.subject}\nMessage: ${values.message.trim()}`
    );
    setSubmittedMessage(encoded);
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-[82px] border-t border-[#064B32]/8 bg-[#F3F3E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left: Official Contact & WhatsApp Numbers + Gmail */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
              {BRAND_CONTACT.company}
            </p>
            <h2 className="mt-3 font-serif text-[34px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#064B32] sm:text-[40px]">
              Contact &amp; WhatsApp Orders
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#24392E]/85">
              Reach DEA Gold Industries directly on any of our three official phone and WhatsApp
              numbers, or email us for retail, bulk, and household orders.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#064B32]/12 pt-7">
              {BRAND_CONTACT.phones.map((line) => (
                <div
                  key={line.raw}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#064B32]/12 bg-white px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32]">
                      <Phone className="h-[17px] w-[17px]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#648B42]">
                        {line.label}
                      </p>
                      <a
                        href={`tel:+${line.whatsappNumber}`}
                        className="text-[16px] font-semibold text-[#064B32] tabular-nums hover:underline"
                      >
                        {line.display}
                      </a>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${line.whatsappNumber}?text=${encodeURIComponent(
                      'Assalam-o-Alaikum, I would like to order DEA Premium Gold Cooking Oil.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] bg-[#064B32] px-3.5 py-2 text-[12.5px] font-semibold text-[#FAF9F0] transition-colors hover:bg-[#073D2B] whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              ))}

              <div className="flex items-start gap-3.5 rounded-[12px] border border-[#064B32]/12 bg-white px-4 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32]">
                  <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#648B42]">
                    Official Gmail
                  </p>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="mt-0.5 block break-all text-[15px] font-semibold text-[#064B32] hover:underline"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2 text-[13.5px] text-[#24392E]/75">
                <Clock className="h-4 w-4 text-[#648B42]" strokeWidth={1.8} />
                <span>{BRAND_CONTACT.hours}</span>
              </div>
            </div>
          </div>

          {/* Right: Validated Inquiry Form with instant WhatsApp/Email handoff */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[#064B32]/12 bg-white p-6 sm:p-9">
              <h3 className="font-serif text-[24px] font-semibold text-[#064B32]">
                Send an Inquiry
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#24392E]/78">
                Complete the form below to prepare your message for WhatsApp or Gmail.
              </p>

              {submittedMessage && (
                <div
                  role="status"
                  className="mt-5 rounded-[12px] border border-[#648B42]/35 bg-[#EAF1DF] p-4 text-[#064B32]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
                    <div className="text-[14px] leading-[1.55]">
                      <p className="font-semibold">Your message is ready to send.</p>
                      <p className="mt-0.5 text-[#24392E]/85">
                        Choose WhatsApp or Gmail below to deliver it directly to DEA Gold Industries.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={`https://wa.me/${BRAND_CONTACT.phones[0].whatsappNumber}?text=${submittedMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] bg-[#064B32] px-4 py-2 text-[13px] font-semibold text-[#FAF9F0] hover:bg-[#073D2B]"
                        >
                          <MessageCircle className="h-4 w-4" strokeWidth={2} />
                          <span>Send on WhatsApp</span>
                        </a>
                        <a
                          href={`mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
                            'DEA Cooking Oil Inquiry'
                          )}&body=${submittedMessage}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] border border-[#064B32] bg-white px-4 py-2 text-[13px] font-semibold text-[#064B32] hover:bg-[#FAF9F0]"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.9} />
                          <span>Open in Gmail</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13.5px] font-medium text-[#064B32]"
                    >
                      Full Name <span className="text-[#648B42]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#FAF9F0]/60 px-3.5 py-2.5 text-[15px] text-[#24392E] placeholder:text-[#24392E]/42 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064B32]/25 ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#064B32]/18 focus:border-[#064B32]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13.5px] font-medium text-[#064B32]"
                    >
                      Phone / WhatsApp or Email <span className="text-[#648B42]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, phone: e.target.value }));
                        if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                      }}
                      placeholder="03XX-XXXXXXX or email"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#FAF9F0]/60 px-3.5 py-2.5 text-[15px] text-[#24392E] placeholder:text-[#24392E]/42 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064B32]/25 ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#064B32]/18 focus:border-[#064B32]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13.5px] font-medium text-[#064B32]"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={values.subject}
                    onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                    className="mt-1.5 min-h-[46px] w-full rounded-[10px] border border-[#064B32]/18 bg-[#FAF9F0]/60 px-3.5 py-2.5 text-[15px] text-[#24392E] transition-colors focus:border-[#064B32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064B32]/25"
                  >
                    <option value="Order Inquiry">Order Inquiry</option>
                    <option value="Wholesale & Distributor Supply">Wholesale &amp; Distributor Supply</option>
                    <option value="Product Sizes & Pricing">Product Sizes &amp; Pricing</option>
                    <option value="Customer Support">Customer Support</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-medium text-[#064B32]"
                  >
                    Message <span className="text-[#648B42]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder="Share your required bottle sizes, quantity, and city..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 w-full resize-y rounded-[10px] border bg-[#FAF9F0]/60 px-3.5 py-2.5 text-[15px] text-[#24392E] placeholder:text-[#24392E]/42 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064B32]/25 ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#064B32]/18 focus:border-[#064B32]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[12.5px] font-medium text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-[12.5px] text-[#24392E]/62">
                    Fields marked with * are required.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#064B32] px-6 py-3 text-[15px] font-semibold text-[#FAF9F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073D2B] hover:shadow-[0_10px_24px_-10px_rgba(6,75,50,0.45)] cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.9} />
                    <span>Prepare Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
