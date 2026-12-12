import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ProductsPageProps {
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyFast: (product: Product, quantity?: number) => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Processor',
  'Graphics Card',
  'Motherboard',
  'Memory',
  'Storage',
  'Cooling',
  'Power Supply',
  'Chassis',
];

const BRANDS: string[] = [
  'All',
  ...Array.from(new Set(PRODUCTS.map((item) => item.brand))),
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onOpenProduct,
  onAddToCart,
  onBuyFast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesBrand = selectedBrand === 'All' || item.brand === selectedBrand;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortSpec.toLowerCase().includes(query);
      return matchesCat && matchesBrand && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10">
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
            Products
          </h1>
          <div className="text-xs font-normal text-[#64748B] tabular-nums">
            {filteredProducts.length} / {PRODUCTS.length} items
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components or brands..."
              aria-label="Search components"
              className="h-11 w-full rounded-lg border border-[#E2E8F0] bg-white pr-4 pl-10 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by brand"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="h-11 cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-normal text-[#0F172A] focus-visible:border-[#2563EB] focus-visible:outline-none"
            >
              {BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === 'All' ? 'All Brands' : brand}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              className="h-11 cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-normal text-[#0F172A] focus-visible:border-[#2563EB] focus-visible:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Categories">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={onOpenProduct}
              onAddToCart={onAddToCart}
              onBuyFast={(item) => onBuyFast(item, 1)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center">
          <h2 className="text-lg font-bold text-[#0F172A]">
            No matching parts
          </h2>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedBrand('All');
              setSearchQuery('');
            }}
            className="mt-4 cursor-pointer rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
};
