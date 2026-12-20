import {
  ArrowRight,
  Award,
  Feather,
  Flame,
  ShieldCheck,
  Sprout,
  Utensils,
} from 'lucide-react';
import { BENEFITS } from '../data/catalog';
import type { BenefitItem } from '../types/store';

const ICON_MAP: Record<BenefitItem['iconName'], typeof Sprout> = {
  sprout: Sprout,
  shieldCheck: ShieldCheck,
  flame: Flame,
  feather: Feather,
  utensils: Utensils,
  award: Award,
};

interface BenefitsSectionProps {
  onOpenStory: () => void;
}

export function BenefitsSection({ onOpenStory }: BenefitsSectionProps) {
  return (
    <section
      id="benefits"
      className="relative scroll-mt-[82px] border-t border-[#064B32]/8 bg-[#F3F3E7] py-16 sm:py-20 lg:py-24"
    >
      {/* Anchor target for "Our Story" navigation */}
      <span id="our-story" className="absolute -top-[82px] left-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Side */}
          <div className="lg:col-span-4 lg:sticky lg:top-[110px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
              Our Commitment
            </p>

            <h2 className="mt-3 font-serif text-[34px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#064B32] sm:text-[40px] lg:text-[42px]">
              Quality You Can Feel in Every Drop
            </h2>

            {/* Subtle golden brushstroke SVG accent */}
            <svg
              width="124"
              height="14"
              viewBox="0 0 124 14"
              fill="none"
              aria-hidden="true"
              className="mt-4"
            >
              <path
                d="M2 10.5C31 4.2 78.5 2.5 122 8.2"
                stroke="#E6AF25"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 text-[16px] font-medium leading-[1.55] text-[#064B32]/90">
              Thoughtfully prepared for kitchens that value consistency and natural simplicity.
            </p>

            <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#24392E]/85">
              From careful sunflower and canola selection to clean bottling and sealed golden caps,
              every stage of DEA Gold Industries&apos; process focuses on dependable everyday
              cooking quality.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenStory}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#064B32] bg-transparent px-6 py-3 text-[14.5px] font-semibold text-[#064B32] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#064B32] hover:text-[#FAF9F0] cursor-pointer whitespace-nowrap"
              >
                <span>Learn More About Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>

          {/* Right Side: 3x2 border-separated feature grid (no heavy shadows) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-t border-l border-[#064B32]/12 bg-[#FAF9F0]/65">
              {BENEFITS.map((benefit) => {
                const Icon = ICON_MAP[benefit.iconName];
                return (
                  <article
                    key={benefit.id}
                    className="group flex flex-col border-r border-b border-[#064B32]/12 p-6 sm:p-7 transition-colors duration-200 hover:bg-[#FFFFFF]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32] transition-transform duration-200 group-hover:-translate-y-0.5">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
                    </span>

                    <h3 className="mt-5 font-serif text-[19px] font-semibold leading-[1.3] text-[#064B32]">
                      {benefit.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#24392E]/82">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
