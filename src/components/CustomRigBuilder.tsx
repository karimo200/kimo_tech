import React from 'react';
import { AlertTriangle, CheckCircle2, Eye, RotateCcw, ShoppingBag, Zap } from 'lucide-react';
import { BUILDER_PRESETS, DEFAULT_BUILDER_SELECTION, PRODUCTS } from '../data/products';
import { BuilderSelection, Product, ProductCategory } from '../types';
import { ProductVisual } from './ProductVisual';

interface CustomRigBuilderProps {
  selection: BuilderSelection;
  onSelectPart: (category: ProductCategory, productId: string) => void;
  onApplyPreset: (selection: BuilderSelection) => void;
  onOpenProduct: (product: Product) => void;
  onAddKitToCart: (products: Product[]) => void;
  onBuyKitFast: (products: Product[]) => void;
}

const BUILDER_SLOTS: ProductCategory[] = [
  'Processor',
  'Motherboard',
  'Graphics Card',
  'Memory',
  'Storage',
  'Cooling',
  'Power Supply',
  'Chassis',
];

export const CustomRigBuilder: React.FC<CustomRigBuilderProps> = ({
  selection,
  onSelectPart,
  onApplyPreset,
  onOpenProduct,
  onAddKitToCart,
  onBuyKitFast,
}) => {
  const selectedProducts = BUILDER_SLOTS.map((cat) => {
    const id = selection[cat];
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS.find((p) => p.category === cat)!;
  });

  const cpu = selectedProducts.find((p) => p.category === 'Processor');
  const mobo = selectedProducts.find((p) => p.category === 'Motherboard');
  const psu = selectedProducts.find((p) => p.category === 'Power Supply');

  const socketCompatible = Boolean(cpu?.socket && mobo?.socket && cpu.socket === mobo.socket);

  const estimatedLoadWatts = selectedProducts.reduce((sum, p) => {
    if (p.category === 'Power Supply') return sum;
    return sum + p.wattage;
  }, 45);

  const psuCapacity = psu?.wattage || 1000;
  const loadPercent = Math.min(100, Math.round((estimatedLoadWatts / psuCapacity) * 100));
  const powerCompatible = estimatedLoadWatts <= psuCapacity * 0.85;
  const totalKitPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <section id="rig-builder" className="bg-white py-10">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Custom Configurator
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0F172A]">
              Build Your Kit
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BUILDER_PRESETS.map((preset) => {
              const isPresetActive =
                preset.selection.Processor === selection.Processor &&
                preset.selection['Graphics Card'] === selection['Graphics Card'] &&
                preset.selection.Motherboard === selection.Motherboard;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.selection)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 text-left transition-colors ${
                    isPresetActive
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="text-xs font-semibold">{preset.label}</div>
                  <div
                    className={`mt-0.5 text-[11px] font-normal ${
                      isPresetActive ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                    }`}
                  >
                    {preset.summary}
                  </div>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onApplyPreset(DEFAULT_BUILDER_SELECTION)}
              title="Reset build"
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 8 Slots */}
          <div className="space-y-2.5 lg:col-span-8">
            {BUILDER_SLOTS.map((slotCategory) => {
              const options = PRODUCTS.filter((p) => p.category === slotCategory);
              const current = selectedProducts.find((p) => p.category === slotCategory)!;

              return (
                <div
                  key={slotCategory}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(current)}
                      aria-label={`View ${current.name}`}
                      className="h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1"
                    >
                      <ProductVisual product={current} />
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                        <span className="font-normal uppercase tracking-wider">
                          {slotCategory}
                        </span>
                        {current.socket && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#2563EB]">{current.socket}</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(current)}
                        className="mt-0.5 block truncate text-left text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
                      >
                        {current.name}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:shrink-0">
                    {options.length > 1 ? (
                      <select
                        aria-label={`Select ${slotCategory}`}
                        value={current.id}
                        onChange={(e) => onSelectPart(slotCategory, e.target.value)}
                        className="min-h-[38px] max-w-[200px] cursor-pointer rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-normal text-[#0F172A] tabular-nums focus-visible:border-[#2563EB] focus-visible:outline-none"
                      >
                        {options.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.name} (${opt.price})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="text-xs font-normal text-[#64748B]">Included</span>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenProduct(current)}
                      title="View product"
                      aria-label={`View ${current.name}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <Eye className="h-4 w-4" />
                    </button>

                    <div className="w-16 text-right text-sm font-medium tracking-tight text-[#0F172A] tabular-nums">
                      ${current.price.toLocaleString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Kit Summary
              </h3>

              <div className="mt-4 space-y-3">
                <div
                  className={`flex items-center gap-2.5 rounded-lg border p-3 text-xs font-medium ${
                    socketCompatible
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#0F172A]'
                      : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]'
                  }`}
                >
                  {socketCompatible ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                  )}
                  <span>
                    {socketCompatible
                      ? `Socket Match (${cpu?.socket})`
                      : `Mismatch: ${cpu?.socket} / ${mobo?.socket}`}
                  </span>
                </div>

                <div className="rounded-lg border border-[#E2E8F0] bg-white p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-normal text-[#475569]">Power Load</span>
                    <span className="font-medium text-[#0F172A] tabular-nums">
                      {estimatedLoadWatts}W / {psuCapacity}W
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        powerCompatible ? 'bg-[#2563EB]' : 'bg-[#0F172A]'
                      }`}
                      style={{ width: `${loadPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-normal text-[#475569]">Total (8 Parts)</span>
                  <span className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                    ${totalKitPrice.toLocaleString()}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onAddKitToCart(selectedProducts)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add Kit to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onBuyKitFast(selectedProducts)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                  >
                    <Zap className="h-4 w-4" />
                    <span>Buy Kit Fast</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
