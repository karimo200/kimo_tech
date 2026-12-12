import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  activePage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  cartCount,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'builder', label: 'Build Your Kit' },
    { id: 'checkout', label: 'Checkout' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-xl font-bold tracking-[0.22em] text-[#0F172A] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          kit pc
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (item.id === 'products' && activePage === 'product-info');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'font-semibold text-[#0F172A]'
                    : 'font-normal text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('cart')}
            aria-label={`Cart (${cartCount} items)`}
            className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              activePage === 'cart'
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            <span className="rounded bg-white/20 px-1.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive =
                activePage === item.id ||
                (item.id === 'products' && activePage === 'product-info');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm ${
                    isActive
                      ? 'bg-[#F1F5F9] font-semibold text-[#0F172A]'
                      : 'font-normal text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
