import { useEffect } from 'react';
import { Clock, ShoppingBag, Users, X } from 'lucide-react';
import { BRAND_CONTACT, FAQ_ITEMS, formatPKR } from '../data/catalog';
import type { InfoModalTopic, Product, RecipeItem } from '../types/store';

interface InfoModalProps {
  topic: InfoModalTopic;
  recipe: RecipeItem | null;
  product: Product | null;
  onAddToCart?: (product: Product) => void;
  onClose: () => void;
}

export function InfoModal({
  topic,
  recipe,
  product,
  onAddToCart,
  onClose,
}: InfoModalProps) {
  const isOpen = Boolean(topic || recipe || product);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  let title = '';
  let eyebrow = '';

  if (product) {
    eyebrow = `${BRAND_CONTACT.company} · ${product.size}`;
    title = `${product.name} — ${product.size}`;
  } else if (recipe) {
    eyebrow = recipe.category;
    title = recipe.title;
  } else if (topic === 'story') {
    eyebrow = 'Our Story';
    title = `${BRAND_CONTACT.company}`;
  } else if (topic === 'faq') {
    eyebrow = 'Help Center';
    title = 'Frequently Asked Questions';
  } else if (topic === 'shipping') {
    eyebrow = 'Customer Support';
    title = 'Shipping Information';
  } else if (topic === 'returns') {
    eyebrow = 'Customer Support';
    title = 'Return Policy';
  } else if (topic === 'privacy') {
    eyebrow = 'Legal Notice';
    title = 'Privacy Policy';
  } else if (topic === 'terms') {
    eyebrow = 'Legal Notice';
    title = 'Terms & Conditions';
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-[#073D2B]/60 backdrop-blur-[2px] cursor-pointer"
      />

      <div
        className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-[18px] border border-[#064B32]/12 bg-[#FAF9F0] p-6 sm:p-8 shadow-[0_28px_70px_-24px_rgba(7,61,43,0.5)] animate-modal-in ${
          product ? 'max-w-[780px]' : 'max-w-[640px]'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#064B32]/10 pb-4">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#648B42]">
              {eyebrow}
            </p>
            <h2 className="mt-1 font-serif text-[24px] sm:text-[28px] font-semibold leading-[1.2] text-[#064B32]">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#24392E] transition-colors hover:bg-[#EAF1DF] hover:text-[#064B32] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.9} />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-[#24392E]/88">
          {product && (
            <>
              <div className="overflow-hidden rounded-[12px] bg-[#07241A]">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="mx-auto max-h-[62vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div>
                  <p className="text-[14.5px] text-[#24392E]/85 max-w-[46ch]">
                    {product.fullDescription}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[24px] font-bold text-[#064B32] tabular-nums">
                    {formatPKR(product.price)}
                  </span>
                  {onAddToCart && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#064B32] px-5 py-2.5 text-[14.5px] font-semibold text-[#FAF9F0] hover:bg-[#073D2B] cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.9} />
                      <span>Add to Cart</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {recipe && (
            <>
              <p>{recipe.summary}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#064B32]/10 py-3 text-[13.5px] text-[#064B32]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock className="h-4 w-4 text-[#648B42]" strokeWidth={1.8} />
                  Prep {recipe.prepTime} · Cook {recipe.cookTime}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Users className="h-4 w-4 text-[#648B42]" strokeWidth={1.8} />
                  {recipe.servings}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-[19px] font-semibold text-[#064B32]">
                  Ingredients
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                  {recipe.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-[19px] font-semibold text-[#064B32]">
                  Preparation
                </h3>
                <ol className="mt-2.5 list-decimal space-y-2.5 pl-5">
                  {recipe.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </>
          )}

          {topic === 'story' && (
            <>
              <p>
                <strong>{BRAND_CONTACT.company}</strong> produces{' '}
                <strong>{BRAND_CONTACT.fullName}</strong> — a cold pressed, extra refined sunflower
                and canola cooking oil designed for everyday family kitchens.
              </p>
              <p>
                Offered in four clear sizes—1 Litre (PKR 550), 2 Litres (PKR 1,000), 3 Litres
                (PKR 1,500), and 5 Litres (PKR 2,500)—each bottle features sealed golden capping and
                signature forest-green sunflower labeling.
              </p>
              <p>
                For household orders, retail distribution, or wholesale supply, contact us on{' '}
                {BRAND_CONTACT.phones.map((p) => p.display).join(', ')} or email{' '}
                {BRAND_CONTACT.email}.
              </p>
            </>
          )}

          {topic === 'faq' && (
            <div className="divide-y divide-[#064B32]/10">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-serif text-[18px] font-semibold text-[#064B32]">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#24392E]/84">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          )}

          {topic === 'shipping' && (
            <>
              <p>
                Delivery availability, dispatch timings, and charges are confirmed directly when
                you send your order via WhatsApp or email ({BRAND_CONTACT.email}).
              </p>
              <p>
                Call or WhatsApp {BRAND_CONTACT.phones[0].display} for local delivery and bulk
                carton shipping inquiries.
              </p>
            </>
          )}

          {topic === 'returns' && (
            <>
              <p>
                For damaged seal reports, wrong bottle size deliveries, or replacement inquiries,
                please reach out promptly on WhatsApp or email {BRAND_CONTACT.email} with your order
                details.
              </p>
            </>
          )}

          {topic === 'privacy' && (
            <>
              <p>
                This website saves your selected cart items locally in your browser using{' '}
                <code className="font-mono text-[13px] text-[#064B32]">localStorage</code> so your
                order list stays intact across refreshes.
              </p>
              <p>
                Inquiry forms and WhatsApp checkout links open directly on your device so you stay
                in full control of the messages you send to {BRAND_CONTACT.company}.
              </p>
            </>
          )}

          {topic === 'terms' && (
            <>
              <p>
                Bottle prices are listed in Pakistani Rupees (PKR): 1 Litre (PKR 550), 2 Litres
                (PKR 1,000), 3 Litres (PKR 1,500), and 5 Litres (PKR 2,500). Final availability and
                delivery charges are confirmed directly by {BRAND_CONTACT.company} upon order
                confirmation.
              </p>
            </>
          )}
        </div>

        <div className="mt-7 flex justify-end border-t border-[#064B32]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[#064B32] bg-transparent px-6 py-2.5 text-[14.5px] font-semibold text-[#064B32] transition-colors hover:bg-[#EAF1DF] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
