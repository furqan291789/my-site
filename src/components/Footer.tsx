import { Facebook, Instagram, Mail, MessageCircle, Phone, Youtube } from 'lucide-react';
import { BRAND_CONTACT } from '../data/catalog';
import { BrandLogo } from './BrandLogo';
import type { InfoModalTopic } from '../types/store';

interface FooterProps {
  onOpenModal: (topic: InfoModalTopic) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#073D2B] text-[#FAF9F0]">
      {/* Subtle botanical leaf decorations near footer corners */}
      <svg
        width="210"
        height="210"
        viewBox="0 0 210 210"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 text-[#8DAE68]/10"
      >
        <path
          d="M22 188C52 118 106 60 188 22c-12 78-58 138-166 166Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M22 188L188 22" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 text-[#8DAE68]/10"
      >
        <path
          d="M158 20C124 72 80 116 20 158c8-64 48-114 138-138Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M158 20L20 158" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="DEA Premium Gold Cooking Oil — Home" className="inline-block">
              <BrandLogo variant="light" showDescriptor />
            </a>

            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.68] text-[#EAF1DF]/82">
              {BRAND_CONTACT.fullName} — a product of {BRAND_CONTACT.company}. Cold pressed, extra
              refined sunflower &amp; canola oil in 1L, 2L, 3L, and 5L bottles.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'Instagram', href: '#contact', icon: Instagram },
                { label: 'Facebook', href: '#contact', icon: Facebook },
                { label: 'YouTube', href: '#recipes', icon: Youtube },
                {
                  label: 'WhatsApp',
                  href: `https://wa.me/${BRAND_CONTACT.phones[0].whatsappNumber}`,
                  icon: MessageCircle,
                },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('https') ? '_blank' : undefined}
                  rel={href.startsWith('https') ? 'noopener noreferrer' : undefined}
                  aria-label={`${BRAND_CONTACT.name} on ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EAF1DF]/20 text-[#EAF1DF] transition-colors hover:border-[#E6AF25] hover:bg-[#064B32] hover:text-[#E6AF25]"
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E6AF25]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-[14.5px] text-[#EAF1DF]/85">
              <li>
                <a href="#home" className="transition-colors hover:text-[#FAF9F0]">
                  Home
                </a>
              </li>
              <li>
                <a href="#our-story" className="transition-colors hover:text-[#FAF9F0]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#products" className="transition-colors hover:text-[#FAF9F0]">
                  Products
                </a>
              </li>
              <li>
                <a href="#benefits" className="transition-colors hover:text-[#FAF9F0]">
                  Benefits
                </a>
              </li>
              <li>
                <a href="#recipes" className="transition-colors hover:text-[#FAF9F0]">
                  Recipes
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FAF9F0]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E6AF25]">
              Support
            </h3>
            <ul className="mt-5 space-y-3 text-[14.5px] text-[#EAF1DF]/85">
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FAF9F0]">
                  Contact Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('faq')}
                  className="transition-colors hover:text-[#FAF9F0] cursor-pointer text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('shipping')}
                  className="transition-colors hover:text-[#FAF9F0] cursor-pointer text-left"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('returns')}
                  className="transition-colors hover:text-[#FAF9F0] cursor-pointer text-left"
                >
                  Return Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('privacy')}
                  className="transition-colors hover:text-[#FAF9F0] cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Get in Touch (all 3 WhatsApp/Contact lines + Gmail) */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E6AF25]">
              Get in Touch (Call / WhatsApp)
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] leading-[1.55] text-[#EAF1DF]/85">
              {BRAND_CONTACT.phones.map((line) => (
                <li key={line.raw} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#8DAE68]" strokeWidth={1.7} />
                    <a
                      href={`tel:+${line.whatsappNumber}`}
                      className="tabular-nums font-medium transition-colors hover:text-[#FAF9F0]"
                    >
                      {line.display}
                    </a>
                  </span>
                  <a
                    href={`https://wa.me/${line.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-medium text-[#E6AF25] hover:underline"
                  >
                    WhatsApp
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5 pt-1">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8DAE68]" strokeWidth={1.7} />
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="break-all transition-colors hover:text-[#FAF9F0]"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF9F0]/15 pt-7 text-[13px] text-[#EAF1DF]/72 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND_CONTACT.company}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal('privacy')}
              className="transition-colors hover:text-[#FAF9F0] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('terms')}
              className="transition-colors hover:text-[#FAF9F0] cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
