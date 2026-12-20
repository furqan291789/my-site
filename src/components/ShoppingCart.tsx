import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONTACT, formatPKR } from '../data/catalog';
import type { CartItem } from '../types/store';

interface ShoppingCartProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function ShoppingCart({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: ShoppingCartProps) {
  const [selectedLineIdx, setSelectedLineIdx] = useState(0);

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

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const activeLine = BRAND_CONTACT.phones[selectedLineIdx] ?? BRAND_CONTACT.phones[0];

  const buildWhatsAppOrderUrl = () => {
    const lines = items.map(
      (item) =>
        `• ${item.product.name} (${item.product.size}) × ${item.quantity} = ${formatPKR(
          item.product.price * item.quantity
        )}`
    );
    const message = [
      'Assalam-o-Alaikum DEA Gold Industries,',
      'I would like to place the following order:',
      '',
      ...lines,
      '',
      `Total: ${formatPKR(subtotal)}`,
      '',
      'Please confirm delivery availability and charges.',
    ].join('\n');
    return `https://wa.me/${activeLine.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={onClose}
        className="absolute inset-0 bg-[#073D2B]/45 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer */}
      <div className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#FAF9F0] shadow-[-16px_0_48px_-20px_rgba(7,61,43,0.45)] animate-drawer-in">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#064B32]/12 bg-white px-6 py-5">
          <h2 className="font-serif text-[22px] font-semibold text-[#064B32]">
            Your Cart ({totalCount})
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#24392E] transition-colors hover:bg-[#EAF1DF] hover:text-[#064B32] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.9} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32]">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-serif text-[22px] font-semibold text-[#064B32]">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-[28ch] text-[14.5px] leading-[1.6] text-[#24392E]/78">
                Choose from 1L, 2L, 3L, or 5L DEA Premium Gold Cooking Oil bottles to start your
                order.
              </p>
              <a
                href="#products"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#064B32] px-6 py-3 text-[14.5px] font-semibold text-[#FAF9F0] transition-colors hover:bg-[#073D2B]"
              >
                Browse Bottles
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#064B32]/10">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="h-[92px] w-[72px] shrink-0 overflow-hidden rounded-[8px] border border-[#064B32]/12 bg-[#07241A]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-[16.5px] font-semibold text-[#064B32]">
                          {product.name}
                        </h3>
                        <p className="text-[12.5px] font-medium text-[#648B42] tabular-nums">
                          {product.size} · {formatPKR(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name} ${product.size}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#24392E]/55 transition-colors hover:bg-red-50 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.8} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-[8px] border border-[#064B32]/18 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.size}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-l-[8px] text-[#064B32] hover:bg-[#EAF1DF] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                        <span className="min-w-[30px] text-center text-[13.5px] font-semibold text-[#24392E] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.size}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-r-[8px] text-[#064B32] hover:bg-[#EAF1DF] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>

                      <span className="text-[15.5px] font-semibold text-[#064B32] tabular-nums">
                        {formatPKR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#064B32]/12 bg-white px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[14.5px] font-medium text-[#24392E]/82">
                Subtotal
              </span>
              <span className="text-[22px] font-bold text-[#064B32] tabular-nums">
                {formatPKR(subtotal)}
              </span>
            </div>

            {/* Choose which of the 3 official WhatsApp lines to message */}
            <div className="mt-4">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#648B42]">
                Select WhatsApp Number
              </p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {BRAND_CONTACT.phones.map((line, idx) => (
                  <button
                    key={line.raw}
                    type="button"
                    onClick={() => setSelectedLineIdx(idx)}
                    className={`min-h-[36px] rounded-[8px] border px-1.5 py-1 text-[11px] font-semibold tabular-nums transition-colors cursor-pointer ${
                      selectedLineIdx === idx
                        ? 'border-[#064B32] bg-[#EAF1DF] text-[#064B32]'
                        : 'border-[#064B32]/15 bg-white text-[#24392E]/75 hover:border-[#064B32]/40'
                    }`}
                  >
                    {line.raw.slice(0, 4)}-{line.raw.slice(4)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#064B32] px-5 py-3 text-[15px] font-semibold text-[#FAF9F0] transition-colors hover:bg-[#073D2B]"
              >
                <MessageCircle className="h-[18px] w-[18px]" strokeWidth={2} />
                <span>Order via WhatsApp ({activeLine.display})</span>
              </a>

              <p className="text-center text-[11.5px] text-[#24392E]/60">
                Opens WhatsApp with your itemized PKR order. No online payment is charged on this
                site.
              </p>

              <button
                type="button"
                onClick={onClearCart}
                className="inline-flex min-h-[36px] w-full items-center justify-center text-[13px] font-medium text-[#24392E]/65 transition-colors hover:text-[#064B32] cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
