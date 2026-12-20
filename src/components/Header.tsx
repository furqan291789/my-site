import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Products', href: '#products' },
  { label: 'Recipes', href: '#recipes' },
  { label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  cartCount: number;
  cartBump: boolean;
  onOpenCart: () => void;
}

export function Header({ cartCount, cartBump, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF9F0]/95 backdrop-blur-md border-b border-[#064B32]/12 shadow-[0_6px_24px_-12px_rgba(6,75,50,0.16)]'
          : 'bg-[#FAF9F0] border-b border-[#064B32]/10'
      }`}
    >
      <div className="mx-auto flex h-[76px] lg:h-[82px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Left: Brand logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label="DEA Premium Gold Cooking Oil — Home"
          className="rounded-md py-1 focus-visible:outline-2 focus-visible:outline-[#064B32] shrink-0"
        >
          <BrandLogo variant="dark" showDescriptor />
        </a>

        {/* Right: Desktop Navigation + Cart */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-9 shrink-0">
          <nav aria-label="Primary navigation" className="flex items-center gap-7 xl:gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-[14.5px] font-medium text-[#24392E] hover:text-[#064B32] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#064B32]/18 bg-white text-[#064B32] transition-all duration-200 hover:border-[#064B32] hover:bg-[#EAF1DF] cursor-pointer shrink-0 ${
              cartBump ? 'animate-cart-bump' : ''
            }`}
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
            <span
              className={`absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-semibold tabular-nums transition-colors ${
                cartCount > 0
                  ? 'bg-[#064B32] text-[#FAF9F0]'
                  : 'bg-[#648B42] text-white'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#064B32]/18 bg-white text-[#064B32] transition-colors hover:bg-[#EAF1DF] cursor-pointer ${
              cartBump ? 'animate-cart-bump' : ''
            }`}
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#064B32] px-1 text-[11px] font-semibold text-[#FAF9F0] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#064B32]/18 bg-white text-[#064B32] transition-colors hover:bg-[#EAF1DF] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        links={NAV_LINKS}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
