import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BenefitsSection } from './components/BenefitsSection';
import { BrandPromotion } from './components/BrandPromotion';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { ProductCollection } from './components/ProductCollection';
import { RecipeBanner } from './components/RecipeBanner';
import { ShoppingCart } from './components/ShoppingCart';
import { TrustStrip } from './components/TrustStrip';
import type { CartItem, InfoModalTopic, Product, RecipeItem } from './types/store';

const CART_STORAGE_KEY = 'dea_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        entry.product &&
        typeof entry.product.id === 'string' &&
        typeof entry.product.price === 'number' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<InfoModalTopic>(null);
  const [activeRecipe, setActiveRecipe] = useState<RecipeItem | null>(null);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    setCartBump(true);
    window.setTimeout(() => setCartBump(false), 360);

    setToastMessage(`Added ${product.name} (${product.size}) to cart`);
    window.setTimeout(() => {
      setToastMessage((msg) =>
        msg === `Added ${product.name} (${product.size}) to cart` ? null : msg
      );
    }, 2800);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F0] text-[#24392E]">
      <Header
        cartCount={totalCartCount}
        cartBump={cartBump}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <BenefitsSection
          onOpenStory={() => {
            setActiveRecipe(null);
            setInspectedProduct(null);
            setActiveModal('story');
          }}
        />
        <RecipeBanner
          onSelectRecipe={(recipe) => {
            setActiveModal(null);
            setInspectedProduct(null);
            setActiveRecipe(recipe);
          }}
        />
        <ProductCollection
          onAddToCart={handleAddToCart}
          onInspectProduct={(product) => {
            setActiveModal(null);
            setActiveRecipe(null);
            setInspectedProduct(product);
          }}
        />
        <BrandPromotion
          onInspectProduct={(product) => {
            setActiveModal(null);
            setActiveRecipe(null);
            setInspectedProduct(product);
          }}
        />
        <ContactSection />
        <TrustStrip />
      </main>

      <Footer
        onOpenModal={(topic) => {
          setActiveRecipe(null);
          setInspectedProduct(null);
          setActiveModal(topic);
        }}
      />

      <ShoppingCart
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <InfoModal
        topic={activeModal}
        recipe={activeRecipe}
        product={inspectedProduct}
        onAddToCart={handleAddToCart}
        onClose={() => {
          setActiveModal(null);
          setActiveRecipe(null);
          setInspectedProduct(null);
        }}
      />

      {/* Transient non-blocking cart confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-[10px] border border-[#064B32]/15 bg-[#064B32] px-4 py-3 text-[14px] font-medium text-[#FAF9F0] shadow-[0_14px_34px_-12px_rgba(6,75,50,0.55)] animate-fade-up"
        >
          <Check className="h-4 w-4 text-[#E6AF25]" strokeWidth={2.5} />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-2 cursor-pointer whitespace-nowrap text-[#E6AF25] underline underline-offset-2 hover:text-[#FAF9F0]"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
