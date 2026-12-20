interface MobileNavigationProps {
  isOpen: boolean;
  links: { label: string; href: string }[];
  onClose: () => void;
}

export function MobileNavigation({ isOpen, links, onClose }: MobileNavigationProps) {
  return (
    <div
      id="mobile-nav-panel"
      aria-hidden={!isOpen}
      className={`lg:hidden overflow-hidden border-t border-[#064B32]/10 bg-[#FAF9F0] transition-all duration-250 ease-out ${
        isOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
      }`}
    >
      <nav
        aria-label="Mobile navigation"
        className="mx-auto flex max-w-[1280px] flex-col px-5 py-4 sm:px-8"
      >
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={isOpen ? 0 : -1}
            onClick={onClose}
            className="flex min-h-[48px] items-center justify-between border-b border-[#064B32]/8 text-[16px] font-medium text-[#24392E] transition-colors hover:text-[#064B32] last:border-b-0"
          >
            <span>{item.label}</span>
            <span className="text-[#648B42]" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
