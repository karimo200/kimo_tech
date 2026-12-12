import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Wrench,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductInfoPageProps {
  product: Product;
  relatedProducts: Product[];
  onBackToProducts: () => void;
  onOpenProductInfo: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyFast: (product: Product, quantity: number) => void;
  onUseInBuilder: (product: Product) => void;
}

export const ProductInfoPage: React.FC<ProductInfoPageProps> = ({
  product,
  relatedProducts,
  onBackToProducts,
  onOpenProductInfo,
  onAddToCart,
  onBuyFast,
  onUseInBuilder,
}) => {
  const [viewMode, setViewMode] = useState<'primary' | 'blueprint' | 'architecture'>('primary');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10">
      {/* Minimal Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2 text-xs font-normal text-[#475569]">
          <button
            type="button"
            onClick={onBackToProducts}
            className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#0F172A] hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Products</span>
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>{product.category}</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[#0F172A]">{product.name}</span>
        </div>
        <span className="text-xs font-normal text-[#64748B] tabular-nums">{product.sku}</span>
      </div>

      {/* Left Photo (Hover Close Zoom) / Right Bio & Specs */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="sticky top-24 space-y-4">
            <div
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => {
                setIsZooming(false);
                setZoomOrigin({ x: 50, y: 50 });
              }}
              onMouseMove={handleMouseMove}
              className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
            >
              <div
                className="h-full w-full transition-transform duration-200 ease-out"
                style={{
                  transform: isZooming ? 'scale(1.65)' : 'scale(1)',
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
              >
                <ProductVisual
                  product={product}
                  viewMode={viewMode}
                  className={viewMode === 'primary' ? 'p-5' : ''}
                />
              </div>

              <div
                className={`pointer-events-none absolute right-4 bottom-4 flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0F172A] shadow-sm transition-opacity duration-150 ${
                  isZooming ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Hover to zoom</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { key: 'primary', label: 'Photo' },
                  { key: 'blueprint', label: 'Size' },
                  { key: 'architecture', label: 'Specs' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`cursor-pointer rounded-lg border py-2.5 text-center text-xs font-semibold transition-colors ${
                    viewMode === tab.key
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Clean Bio, Actions & Specs */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-normal text-[#475569]">
              <span className="uppercase tracking-wider">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0F172A]">{product.stockStatus}</span>
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
              {product.name}
            </h1>

            <p className="mt-3 text-sm font-normal leading-relaxed text-[#475569]">
              {product.description}
            </p>

            <div className="mt-5 flex items-baseline justify-between border-y border-[#E2E8F0] py-4">
              <div className="flex items-baseline gap-3">
                <div className="text-3xl font-medium tracking-tight text-[#0F172A] tabular-nums">
                  ${product.price.toLocaleString()}
                </div>
                {product.savingsAmount && product.savingsAmount > 0 && (
                  <span className="text-sm font-medium text-[#2563EB] tabular-nums">
                    Save ${product.savingsAmount}
                  </span>
                )}
              </div>
              <div className="text-xs font-medium text-[#475569] tabular-nums">
                {product.wattage > 0
                  ? product.category === 'Power Supply'
                    ? `${product.wattage}W Output`
                    : `${product.wattage}W`
                  : 'Chassis'}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#475569]">Quantity</span>
                <div className="flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium text-[#0F172A] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center font-semibold text-[#475569] hover:text-[#0F172A]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 text-[#2563EB]" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onBuyFast(product, quantity)}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  <Zap className="h-4 w-4" />
                  <span>Buy Fast</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onUseInBuilder(product)}
                className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <Wrench className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Use in Rig Builder</span>
              </button>
            </div>
          </div>

          {/* Essential Specifications */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <h2 className="text-base font-bold text-[#0F172A]">
              Specs
            </h2>
            <dl className="mt-3 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <dt className="font-normal text-[#475569]">{spec.label}</dt>
                  <dd className="text-right font-medium text-[#0F172A] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Hardware */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 border-t border-[#E2E8F0] pt-10">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Related Parts
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#CBD5E1]"
              >
                <button
                  type="button"
                  onClick={() => onOpenProductInfo(rel)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded border border-[#E2E8F0] bg-white p-1">
                    <ProductVisual product={rel} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]">
                      {rel.name}
                    </div>
                    <div className="text-sm font-medium tracking-tight text-[#0F172A] tabular-nums">
                      ${rel.price.toLocaleString()}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onBuyFast(rel, 1)}
                  className="shrink-0 cursor-pointer rounded-lg bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
                >
                  Buy Fast
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
