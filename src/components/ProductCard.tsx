import React, { useState } from 'react';
import { Check, ShoppingBag, Zap } from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyFast: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onAddToCart,
  onBuyFast,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleFast = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBuyFast(product);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md">
      <button
        type="button"
        onClick={() => onOpenProduct(product)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#E2E8F0] bg-white p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual
          product={product}
          viewMode="primary"
          className="transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-normal text-[#475569]">
            <span className="uppercase tracking-wider">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.brand}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="mt-1.5 block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <h3 className="line-clamp-1 text-base font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 line-clamp-1 text-xs font-normal text-[#475569]">
            {product.shortSpec}
          </p>
        </div>

        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl font-medium tracking-tight text-[#0F172A] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            {product.savingsAmount && product.savingsAmount > 0 && (
              <span className="text-xs font-medium text-[#2563EB] tabular-nums">
                Save ${product.savingsAmount}
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                justAdded
                  ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F1F5F9]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleFast}
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E293B]"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Buy Fast</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
