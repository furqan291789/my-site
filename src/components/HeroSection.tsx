import { useState } from 'react';
import { ArrowRight, CheckCircle2, Droplets, Leaf, ShieldCheck, Utensils } from 'lucide-react';
import { BRAND_CONTACT, BRAND_IMAGES, HERO_HIGHLIGHTS } from '../data/catalog';

const HIGHLIGHT_ICONS = [Leaf, Droplets, Utensils, ShieldCheck];

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF9F0] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-14 lg:pb-22"
    >
      {/* Subtle botanical ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#EAF1DF]/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#E6AF25]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6 animate-fade-up">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
              A Product of {BRAND_CONTACT.company}
            </p>

            <h1 className="mt-4 max-w-[14ch] font-serif text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#064B32] sm:text-[52px] lg:text-[56px] xl:text-[64px]">
              Bring Pure Gold Goodness{' '}
              <span className="text-[#648B42] font-medium italic">
                to Every Meal
              </span>
            </h1>

            <p className="mt-6 max-w-[50ch] text-[16px] leading-[1.68] text-[#24392E]/88 sm:text-[17px]">
              <strong>DEA Premium Gold Cooking Oil</strong> is a cold pressed, extra refined
              sunflower &amp; canola blend crafted for everyday cooking, traditional family dishes,
              and kitchens across Pakistan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#064B32] px-6 py-3.5 text-[15px] font-semibold text-[#FAF9F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073D2B] hover:shadow-[0_10px_24px_-10px_rgba(6,75,50,0.45)] whitespace-nowrap shrink-0"
              >
                <span>Shop Bottle Range</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>

              <a
                href={`https://wa.me/${BRAND_CONTACT.phones[0].whatsappNumber}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum, I would like to inquire about DEA Premium Gold Cooking Oil.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-[#064B32] bg-transparent px-6 py-3.5 text-[15px] font-semibold text-[#064B32] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAF1DF]/70 whitespace-nowrap shrink-0"
              >
                Order on WhatsApp
              </a>
            </div>

            {/* Four compact product benefit indicators */}
            <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#064B32]/12 pt-7 sm:grid-cols-2">
              {HERO_HIGHLIGHTS.map((label, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? CheckCircle2;
                return (
                  <div key={label} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32]">
                      <Icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
                    </span>
                    <span className="text-[14px] font-medium leading-snug text-[#24392E]">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Real DEA Bottle Packaging Hero Visual */}
          <div className="relative lg:col-span-6 animate-fade-up">
            {/* Subtle golden offset border accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-[20px] border border-[#E6AF25]/40 sm:block"
            />

            <div className="relative mx-auto max-w-[560px] overflow-hidden rounded-[18px] bg-[#07261B] shadow-[0_26px_64px_-24px_rgba(7,61,43,0.45)]">
              <div className="relative aspect-[4/4.35] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={BRAND_IMAGES.hero}
                    alt="DEA Premium Gold Cooking Oil 5 Litres bottle packaging sheet showing front, side, and back views"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#073D2B] p-8 text-center text-[#FAF9F0]">
                    <Droplets className="h-12 w-12 text-[#E6AF25]" strokeWidth={1.5} />
                    <p className="mt-3 font-serif text-2xl font-semibold">
                      DEA Premium Gold Cooking Oil
                    </p>
                    <p className="mt-1 text-sm text-[#EAF1DF]/80">
                      1L · 2L · 3L · 5L Bottles Available
                    </p>
                  </div>
                )}

                {/* Bottom readability scrim with concise range bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#051B13]/92 via-[#051B13]/50 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-5 pb-4 text-[#FAF9F0]">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E6AF25]">
                    Official Packaging
                  </span>
                  <span className="text-[13px] font-medium text-[#EAF1DF] tabular-nums">
                    1L PKR 550 · 2L PKR 1,000 · 3L PKR 1,500 · 5L PKR 2,500
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
