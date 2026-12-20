import { ArrowRight } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/catalog';

interface BrandPromotionProps {
  onInspectProduct: (product: (typeof PRODUCTS)[number]) => void;
}

export function BrandPromotion({ onInspectProduct }: BrandPromotionProps) {
  return (
    <section className="bg-[#FAF9F0] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#064B32]/12 lg:grid-cols-12 items-stretch">
          {/* Left: Dark emerald showcase of all 4 real DEA packaging sizes */}
          <div className="flex flex-col justify-between bg-[#07291E] p-6 sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onInspectProduct(product)}
                  className="group flex flex-col overflow-hidden rounded-[10px] border border-[#E6AF25]/25 bg-[#051B13] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E6AF25] cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-2.5 py-2.5">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#E6AF25]">
                      {product.size}
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#FAF9F0] tabular-nums">
                      {formatPKR(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-5 text-center text-[12px] tracking-[0.16em] uppercase text-[#EAF1DF]/72">
              Click any bottle size to inspect full Front, Side &amp; Back packaging
            </p>
          </div>

          {/* Right: Pale Sage editorial promo panel */}
          <div className="flex flex-col justify-center bg-[#EAF1DF] p-8 sm:p-11 lg:col-span-5 lg:p-12 xl:p-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
              Complete Kitchen Range
            </p>

            <h2 className="mt-3 font-serif text-[32px] font-semibold leading-[1.16] tracking-[-0.015em] text-[#064B32] sm:text-[38px]">
              Good Food Begins with Good Choices
            </h2>

            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#24392E]/86">
              Choose the right size for your home—from the handy 1 Litre bottle (PKR 550) to the
              family 5 Litre jug (PKR 2,500)—all crafted under DEA Gold Industries.
            </p>

            <div className="mt-8">
              <a
                href="#products"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#064B32] px-6 py-3.5 text-[15px] font-semibold text-[#FAF9F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073D2B] hover:shadow-[0_10px_24px_-10px_rgba(6,75,50,0.45)] whitespace-nowrap"
              >
                <span>Shop the Collection</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
