import React from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 px-6 py-8 md:flex-row md:items-center">
        <span className="text-base font-bold tracking-[0.22em] text-[#0F172A]">
          kit pc
        </span>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-normal text-[#475569]" aria-label="Footer navigation">
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'products', label: 'Products' },
              { id: 'builder', label: 'Build Your Kit' },
              { id: 'checkout', label: 'Checkout' },
              { id: 'contact', label: 'Contact' },
            ] as const
          ).map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="cursor-pointer font-normal transition-colors hover:text-[#2563EB]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="text-xs font-normal text-[#64748B] tabular-nums">
          © {new Date().getFullYear()} kit pc
        </div>
      </div>
    </footer>
  );
};
