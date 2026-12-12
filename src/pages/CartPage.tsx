import React from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { CartItem, PageRoute, Product } from '../types';
import { ProductVisual } from '../components/ProductVisual';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOpenProduct: (product: Product) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenBuilder: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenProduct,
  onNavigate,
  onOpenBuilder,
}) => {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 18;
  const estimatedTax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + estimatedTax;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="mx-auto max-w-lg rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F172A]">
            Your cart is empty
          </h1>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="cursor-pointer rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B]"
            >
              Browse Products
            </button>
            <button
              type="button"
              onClick={onOpenBuilder}
              className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#CBD5E1]"
            >
              Build Your Kit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] tabular-nums">
          Cart ({totalCount})
        </h1>
        <button
          type="button"
          onClick={onClearCart}
          className="cursor-pointer text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  aria-label={`View ${product.name}`}
                  className="h-20 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1.5"
                >
                  <ProductVisual product={product} />
                </button>

                <div className="min-w-0">
                  <div className="text-xs font-normal uppercase tracking-wider text-[#64748B]">
                    {product.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="mt-0.5 block truncate text-left text-base font-semibold text-[#0F172A] hover:text-[#2563EB]"
                  >
                    {product.name}
                  </button>
                  <div className="mt-0.5 text-xs font-normal text-[#64748B] tabular-nums">
                    ${product.price.toLocaleString()} each
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC]">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-[#0F172A] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="w-24 text-right text-base font-medium tracking-tight text-[#0F172A] tabular-nums">
                  ${(product.price * quantity).toLocaleString()}
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(product.id)}
                  aria-label={`Remove ${product.name}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E2E8F0] bg-white font-semibold text-[#64748B] hover:border-[#CBD5E1] hover:text-[#0F172A]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Summary
            </h2>

            <dl className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="font-normal text-[#475569]">Subtotal</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">
                  ${subtotal.toLocaleString()}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-normal text-[#475569]">Shipping</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">
                  {shipping === 0 ? 'Free' : `$${shipping}`}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-normal text-[#475569]">Tax (8%)</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">
                  ${estimatedTax.toFixed(2)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-base">
                <dt className="font-semibold text-[#0F172A]">Total</dt>
                <dd className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                <span>Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#CBD5E1]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
