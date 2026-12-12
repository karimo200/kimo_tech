import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';
import { BUNDLE_DEALS, PRODUCTS } from '../data/products';
import { BundleDeal, PageRoute, Product } from '../types';
import { ProductVisual } from '../components/ProductVisual';
import { HomeScrollCompanion } from '../components/HomeScrollCompanion';

interface HomePageProps {
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyFast: (product: Product, quantity?: number) => void;
  onAddBundleToCart: (bundle: BundleDeal, products: Product[]) => void;
  onBuyBundleFast: (bundle: BundleDeal, products: Product[]) => void;
  onNavigate: (page: PageRoute) => void;
}

interface HomeShelfCardProps {
  product: Product;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
}

const HomeShelfCard: React.FC<HomeShelfCardProps> = ({
  product,
  onOpenProduct,
  onAddToCart,
}) => {
  return (
    <article className="kit-glass-card group flex w-full flex-col justify-between rounded-xl p-5 hover:-translate-y-1">
      <div>
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`View ${product.name}`}
          className="relative aspect-[5/4] w-full cursor-pointer overflow-hidden rounded bg-transparent p-2"
        >
          <ProductVisual
            product={product}
            viewMode="primary"
            className="transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </button>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="mt-3.5 block w-full cursor-pointer text-center"
        >
          <h3 className="line-clamp-1 text-[15px] font-semibold text-[#0F172A] transition-colors group-hover:text-[#0284C7]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 line-clamp-2 min-h-[34px] text-center text-xs font-normal leading-snug text-[#64748B]">
          {product.shortSpec}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0]/70 pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, 1);
            }}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-[#0284C7] transition-colors hover:bg-[#EFF6FF]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
          {product.savingsAmount && product.savingsAmount > 0 && (
            <span className="text-xs font-medium text-[#2563EB] tabular-nums">
              Save ${product.savingsAmount}
            </span>
          )}
        </div>

        <span className="text-[15px] font-medium text-[#0F172A] tabular-nums">
          ${product.price.toLocaleString()}
        </span>
      </div>
    </article>
  );
};

function useSmoothLoop(length: number) {
  const [index, setIndex] = useState(length);
  const [isSnapping, setIsSnapping] = useState(false);

  const maxIndex = length * 3 - (length > 4 ? 5 : 1);

  const next = () => {
    setIsSnapping(false);
    setIndex((prevIdx) => (prevIdx >= maxIndex ? prevIdx : prevIdx + 1));
  };

  const prev = () => {
    setIsSnapping(false);
    setIndex((prevIdx) => (prevIdx <= 0 ? 0 : prevIdx - 1));
  };

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    if (index < length || index >= length * 2) {
      setIsSnapping(true);
      setIndex((curr) => (((curr % length) + length) % length) + length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsSnapping(false);
        });
      });
    }
  };

  return { index, isSnapping, next, prev, handleTransitionEnd };
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenProduct,
  onAddToCart,
  onBuyFast,
  onAddBundleToCart,
  onNavigate,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 32 * 60 + 29);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 8 * 3600 + 32 * 60 + 29));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const popularSource = PRODUCTS.slice(0, 8);
  const featuredSource = [...PRODUCTS.slice(4), ...PRODUCTS.slice(0, 4)];
  const dealPool = [
    ...PRODUCTS.filter((p) => Boolean(p.savingsAmount)),
    ...PRODUCTS.filter((p) => !p.savingsAmount),
  ];

  const popularLoop = useSmoothLoop(popularSource.length);
  const featuredLoop = useSmoothLoop(featuredSource.length);
  const dealsLoop = useSmoothLoop(dealPool.length);

  const popularTrack = [...popularSource, ...popularSource, ...popularSource];
  const featuredTrack = [...featuredSource, ...featuredSource, ...featuredSource];
  const dealsTrack = [...dealPool, ...dealPool, ...dealPool];

  const promoGPU = PRODUCTS.find((p) => p.id === 'gpu-rtx-5080-studio') || PRODUCTS[3];
  const promoCooler = PRODUCTS.find((p) => p.id === 'cooling-cryoloop-360') || PRODUCTS[6];
  const promoCPU = PRODUCTS.find((p) => p.id === 'cpu-ryzen-9950x') || PRODUCTS[0];
  const featuredBundle = BUNDLE_DEALS[0];
  const featuredBundleProducts = featuredBundle.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="relative bg-transparent">
      <HomeScrollCompanion />

      {/* 1. Full-Screen Editorial Hero over Live Turning 3D PC */}
      <section className="relative z-10 w-full bg-transparent">
        <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-[1440px] items-center px-6 py-12 sm:px-10 lg:px-14">
          <div className="flex w-full items-center gap-8 lg:gap-12">
            {/* Left Vertical Editorial Rail */}
            <div
              aria-hidden="true"
              className="hidden shrink-0 select-none flex-col items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#64748B] lg:flex"
            >
              <span>01</span>
              <span className="h-16 w-px bg-[#94A3B8]/60" />
              <span className="[writing-mode:vertical-rl] rotate-180">SECTION 01</span>
              <span className="h-16 w-px bg-[#94A3B8]/60" />
            </div>

            {/* Left Open Giant Editorial Headline (no card covering the 3D PC) */}
            <div className="max-w-xl">
              <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#0284C7] sm:text-sm">
                CUSTOM LIQUID RIGS
              </div>

              <h1 className="mt-3 text-[52px] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#0F172A] sm:text-[68px] lg:text-[84px]">
                POWER AT
                <br />
                FIRST
                <br />
                BOOT.
              </h1>

              <p className="mt-6 max-w-sm text-sm font-normal leading-relaxed text-[#334155] sm:text-base">
                Precision desktop hardware.
                <br />
                Scroll down to inspect and ignite every part.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#0F172A] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB]"
                >
                  <span>Explore Hardware</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('builder')}
                  className="kit-glass-card cursor-pointer rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0F172A]"
                >
                  Build Your Kit
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Minimal Horizontal Section Cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5"
          >
            <span className="h-0.5 w-7 rounded-full bg-[#0F172A]" />
            <span className="h-1.5 w-1.5 rounded-full border border-[#64748B]" />
            <span className="h-1.5 w-1.5 rounded-full border border-[#64748B]" />
          </div>
        </div>
      </section>

      {/* 2. Popular Products (5-Column Smooth Sliding Shelf) */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0F172A]">Popular Products</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={popularLoop.prev}
              aria-label="Previous popular products"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={popularLoop.next}
              aria-label="Next popular products"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="-mx-2.5 mt-4 overflow-hidden py-1 [--step:100%] sm:[--step:50%] md:[--step:33.333333%] lg:[--step:20%]">
          <div
            onTransitionEnd={popularLoop.handleTransitionEnd}
            style={{
              transform: `translate3d(calc(-${popularLoop.index} * var(--step)), 0, 0)`,
            }}
            className={`flex ${
              popularLoop.isSnapping
                ? ''
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
          >
            {popularTrack.map((product, idx) => (
              <div
                key={`pop-${idx}-${product.id}`}
                className="flex w-full shrink-0 px-2.5 sm:w-1/2 md:w-1/3 lg:w-1/5"
              >
                <HomeShelfCard
                  product={product}
                  onOpenProduct={onOpenProduct}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products (5-Column Smooth Sliding Shelf) */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pt-6 pb-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#0F172A]">Featured Products</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={featuredLoop.prev}
              aria-label="Previous featured products"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={featuredLoop.next}
              aria-label="Next featured products"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="-mx-2.5 mt-4 overflow-hidden py-1 [--step:100%] sm:[--step:50%] md:[--step:33.333333%] lg:[--step:20%]">
          <div
            onTransitionEnd={featuredLoop.handleTransitionEnd}
            style={{
              transform: `translate3d(calc(-${featuredLoop.index} * var(--step)), 0, 0)`,
            }}
            className={`flex ${
              featuredLoop.isSnapping
                ? ''
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
          >
            {featuredTrack.map((product, idx) => (
              <div
                key={`feat-${idx}-${product.id}`}
                className="flex w-full shrink-0 px-2.5 sm:w-1/2 md:w-1/3 lg:w-1/5"
              >
                <HomeShelfCard
                  product={product}
                  onOpenProduct={onOpenProduct}
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Blue Frosted Deals of the Day Strip */}
      <section className="kit-glass-blue relative z-10 w-full py-10">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Title & Live Countdown */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold leading-tight text-white">
                Deals of
                <br />
                the Day
              </h2>
              <div className="mt-3 text-base font-medium tracking-wider text-white/95 tabular-nums">
                {hours} : {minutes} : {seconds}
              </div>
              <button
                type="button"
                onClick={() => onAddBundleToCart(featuredBundle, featuredBundleProducts)}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add {featuredBundle.title} (Save ${featuredBundle.savingsAmount})</span>
              </button>
            </div>

            {/* Right 4 Deal Cards with Smooth Sliding Carousel Controls */}
            <div className="relative lg:col-span-9">
              <div className="-mx-2.5 overflow-hidden py-1 [--step:100%] sm:[--step:50%] lg:[--step:25%]">
                <div
                  onTransitionEnd={dealsLoop.handleTransitionEnd}
                  style={{
                    transform: `translate3d(calc(-${dealsLoop.index} * var(--step)), 0, 0)`,
                  }}
                  className={`flex ${
                    dealsLoop.isSnapping
                      ? ''
                      : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  }`}
                >
                  {dealsTrack.map((product, idx) => (
                    <div
                      key={`deal-${idx}-${product.id}`}
                      className="flex w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/4"
                    >
                      <HomeShelfCard
                        product={product}
                        onOpenProduct={onOpenProduct}
                        onAddToCart={onAddToCart}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={dealsLoop.prev}
                aria-label="Previous deals"
                className="absolute top-1/2 -left-3 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md transition-colors hover:bg-[#F1F5F9]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={dealsLoop.next}
                aria-label="Next deals"
                className="absolute top-1/2 -right-3 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md transition-colors hover:bg-[#F1F5F9]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom 3 Promo Banners */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Promo 1: Frosted Glass Card */}
          <button
            type="button"
            onClick={() => onOpenProduct(promoGPU)}
            className="kit-glass-card group flex cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-xl p-6 text-left hover:-translate-y-1"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {promoGPU.brand}
              </div>
              <div className="mt-1 text-base font-bold text-[#0F172A]">
                {promoGPU.name}
              </div>
              <div className="mt-1 text-xs font-medium text-[#475569] tabular-nums">
                ${promoGPU.price.toLocaleString()}
              </div>
            </div>
            <div className="h-28 w-32 shrink-0 overflow-hidden rounded bg-transparent p-1">
              <ProductVisual
                product={promoGPU}
                className="transition-transform duration-300 group-hover:scale-[1.05]"
              />
            </div>
          </button>

          {/* Promo 2: Blue Frosted Banner Card */}
          <button
            type="button"
            onClick={() => onOpenProduct(promoCooler)}
            className="kit-glass-blue group flex cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-xl p-6 text-left text-white transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {promoCooler.brand}
              </div>
              <div className="mt-1 text-base font-bold text-white">
                {promoCooler.name}
              </div>
              <div className="mt-1 text-xs font-medium text-white/90 tabular-nums">
                ${promoCooler.price.toLocaleString()}
              </div>
            </div>
            <div className="h-28 w-32 shrink-0 overflow-hidden rounded bg-transparent p-1">
              <ProductVisual
                product={promoCooler}
                className="transition-transform duration-300 group-hover:scale-[1.05]"
              />
            </div>
          </button>

          {/* Promo 3: Best Selling + Buy Now */}
          <div className="kit-glass-card flex items-center justify-between gap-4 overflow-hidden rounded-xl p-6">
            <div>
              <div className="text-[11px] font-normal text-[#64748B]">Best Selling</div>
              <button
                type="button"
                onClick={() => onOpenProduct(promoCPU)}
                className="mt-0.5 block cursor-pointer text-left text-base font-bold text-[#0F172A] hover:text-[#0284C7]"
              >
                {promoCPU.name}
              </button>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-sm font-medium text-[#0F172A] tabular-nums">
                  ${promoCPU.price.toLocaleString()}
                </span>
                {promoCPU.savingsAmount && (
                  <span className="text-[11px] font-medium text-[#2563EB] tabular-nums">
                    Save ${promoCPU.savingsAmount}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onBuyFast(promoCPU, 1)}
                className="mt-3 cursor-pointer rounded bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                Buy Now
              </button>
            </div>
            <button
              type="button"
              onClick={() => onOpenProduct(promoCPU)}
              aria-label={`View ${promoCPU.name}`}
              className="h-28 w-32 shrink-0 cursor-pointer overflow-hidden rounded bg-transparent p-1"
            >
              <ProductVisual product={promoCPU} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
