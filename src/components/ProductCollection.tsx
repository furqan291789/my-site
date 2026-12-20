import { useState } from 'react';
import { Check, Droplets, Expand, ShoppingBag } from 'lucide-react';
import { BRAND_CONTACT, formatPKR, PRODUCTS } from '../data/catalog';
import type { Product } from '../types/store';

interface ProductCollectionProps {
  onAddToCart: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

export function ProductCollection({
  onAddToCart,
  onInspectProduct,
}: ProductCollectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1250);
  };

  return (
    <section
      id="products"
      className="scroll-mt-[82px] border-t border-[#064B32]/8 bg-[#F3F3E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
            {BRAND_CONTACT.company}
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#064B32] sm:text-[42px]">
            Our Product Collection
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#24392E]/85">
            Official DEA Premium Gold Cooking Oil packaging across all four family bottle sizes.
          </p>
        </div>

        {/* 4-column desktop / 2-column tablet & wide mobile / 1-column narrow mobile */}
        <div className="mt-12 grid grid-cols-1 gap-6 min-[520px]:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {PRODUCTS.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            const imgFailed = failedImages[product.id];

            return (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#064B32]/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#064B32]/28 hover:shadow-[0_18px_38px_-22px_rgba(6,75,50,0.34)]"
              >
                {/* Dark evergreen studio frame harmonizing with the user's real packaging sheets */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#07241A]">
                  {product.featuredTag && (
                    <span className="absolute left-3 top-3 z-10 rounded-[6px] bg-[#E6AF25] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#064B32] shadow-sm">
                      {product.featuredTag}
                    </span>
                  )}

                  {!imgFailed ? (
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      aria-label={`Inspect full packaging sheet for ${product.name} ${product.size}`}
                      className="block h-full w-full cursor-pointer text-left"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FAF9F0]">
                      <Droplets className="h-10 w-10 text-[#E6AF25]" strokeWidth={1.6} />
                      <span className="mt-2 font-serif text-lg">
                        DEA {product.size}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`View larger packaging for ${product.size}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[8px] bg-[#064B32]/88 px-2.5 py-1.5 text-[11.5px] font-medium text-[#FAF9F0] backdrop-blur-sm transition-colors hover:bg-[#064B32] cursor-pointer"
                  >
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.9} />
                    <span>View Sheet</span>
                  </button>
                </div>

                {/* Product content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#648B42]">
                      {product.size}
                    </p>
                    <span className="text-[11.5px] text-[#24392E]/58">
                      Sunflower &amp; Canola
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-[20px] font-semibold leading-[1.28] text-[#064B32]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.58] text-[#24392E]/82">
                    {product.shortDescription}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between border-t border-[#064B32]/10 pt-3.5">
                      <span className="text-[12.5px] font-medium text-[#24392E]/65">
                        Price
                      </span>
                      <span className="text-[20px] font-bold tracking-tight text-[#064B32] tabular-nums">
                        {formatPKR(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`mt-3.5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] px-4 py-3 text-[14.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isAdded
                          ? 'bg-[#648B42] text-white'
                          : 'bg-[#064B32] text-[#FAF9F0] hover:bg-[#073D2B] hover:shadow-[0_8px_20px_-8px_rgba(6,75,50,0.45)]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" strokeWidth={2.4} />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" strokeWidth={1.9} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
