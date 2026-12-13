'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, ChevronLeft, ChevronRight, Check, RotateCcw } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import PromoBanner from '@/components/product/PromoBanner';
import { EmptyState } from '@/components/ui/States';
import { cx } from '@/lib/format';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'price_asc', label: 'Price: Low to high' },
  { value: 'price_desc', label: 'Price: High to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'popular', label: 'Most popular' },
];

const RATING_OPTIONS = [4, 3, 2, 1];

export default function ProductsView({ products, meta, categories, brands }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const applyFilter = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') params.delete(key);
      else params.set(key, value);
    });
    params.delete('page');
    router.push(`/products?${params.toString()}`);
  };

  const goToPage = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page);
    router.push(`/products?${params.toString()}`);
  };

  const activeCategory = searchParams.get('category') || '';
  const activeBrand = searchParams.get('brand') || '';
  const activeRating = searchParams.get('rating') || '';
  const activeSort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search');

  const hasActiveFilters = ['category', 'brand', 'minPrice', 'maxPrice', 'rating', 'inStock', 'featured'].some(
    (key) => searchParams.get(key)
  );

  const clearFilters = () => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    router.push(`/products?${params.toString()}`);
  };

  const FilterOption = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={cx(
        'flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm transition-colors',
        active ? 'bg-accent-light font-medium text-primary' : 'text-muted hover:bg-ink/[0.03] hover:text-ink'
      )}
    >
      <span className="line-clamp-1">{children}</span>
      {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.5} />}
    </button>
  );

  const FilterSection = ({ title, children }) => (
    <div className="py-5 first:pt-0 last:pb-0">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-ink">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );

  const filtersPanel = (
    <div className="divide-y divide-border">
      <FilterSection title="Category">
        <div className="space-y-0.5">
          <FilterOption active={!activeCategory} onClick={() => applyFilter({ category: undefined })}>
            All categories
          </FilterOption>
          {categories.map((cat) => (
            <FilterOption
              key={cat._id}
              active={activeCategory === cat._id}
              onClick={() => applyFilter({ category: cat._id })}
            >
              {cat.name}
            </FilterOption>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Brand">
        <div className="space-y-0.5">
          <FilterOption active={!activeBrand} onClick={() => applyFilter({ brand: undefined })}>
            All brands
          </FilterOption>
          {brands.map((brand) => (
            <FilterOption
              key={brand._id}
              active={activeBrand === brand._id}
              onClick={() => applyFilter({ brand: brand._id })}
            >
              {brand.name}
            </FilterOption>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label className="mb-1 block text-xs text-muted">Min</label>
            <input
              type="number"
              min="0"
              placeholder="₹0"
              defaultValue={searchParams.get('minPrice') || ''}
              onBlur={(e) => applyFilter({ minPrice: e.target.value })}
              className="input h-9 w-full text-sm"
            />
          </div>
          <span className="mt-5 text-muted">–</span>
          <div className="flex-1">
            <label className="mb-1 block text-xs text-muted">Max</label>
            <input
              type="number"
              min="0"
              placeholder="Any"
              defaultValue={searchParams.get('maxPrice') || ''}
              onBlur={(e) => applyFilter({ maxPrice: e.target.value })}
              className="input h-9 w-full text-sm"
            />
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Rating">
        <div className="space-y-0.5">
          {RATING_OPTIONS.map((r) => (
            <FilterOption
              key={r}
              active={activeRating === String(r)}
              onClick={() => applyFilter({ rating: activeRating === String(r) ? undefined : r })}
            >
              {r}+ stars
            </FilterOption>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Availability">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input
            type="checkbox"
            checked={searchParams.get('inStock') === 'true'}
            onChange={(e) => applyFilter({ inStock: e.target.checked ? 'true' : undefined })}
            className="h-4 w-4 rounded border-border accent-[rgb(var(--color-primary))]"
          />
          In stock only
        </label>
      </FilterSection>

      {hasActiveFilters && (
        <div className="pt-5">
          <button
            onClick={clearFilters}
            className="flex w-full items-center justify-center gap-1.5 rounded-md border border-border py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear all filters
          </button>
        </div>
      )}
    </div>
  );

  const activeFilterCount = ['category', 'brand', 'minPrice', 'maxPrice', 'rating', 'inStock'].filter((key) =>
    searchParams.get(key)
  ).length;

  return (
    <div className="container py-10">
      <PromoBanner className="mb-8" />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl text-ink">{search ? `Results for "${search}"` : 'Shop all'}</h1>
          {meta && <p className="mt-1 text-sm text-muted">{meta.totalItems} products</p>}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm text-ink transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
          <select
            value={activeSort}
            onChange={(e) => applyFilter({ sort: e.target.value })}
            className="input h-9 w-auto text-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-lg border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-base text-ink">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                Filters
              </h2>
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-accent-light px-2 py-0.5 text-xs font-medium text-primary">
                  {activeFilterCount} active
                </span>
              )}
            </div>
            <div className="mt-4">{filtersPanel}</div>
          </div>
        </aside>

        {isFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/40" onClick={() => setIsFilterOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-surface p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-lg text-ink">Filters</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-1 text-muted hover:bg-ink/5 hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filtersPanel}
            </div>
          </div>
        )}

        <div>
          {products.length === 0 && (
            <EmptyState
              icon="search"
              title="No products found"
              description="Try adjusting your filters or search terms."
            />
          )}

          {products.length > 0 && (
            <>
              <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {meta && meta.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-4">
                  <button
                    onClick={() => goToPage(meta.page - 1)}
                    disabled={!meta.hasPrevPage}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border disabled:opacity-30"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-muted">
                    Page {meta.page} of {meta.totalPages}
                  </span>
                  <button
                    onClick={() => goToPage(meta.page + 1)}
                    disabled={!meta.hasNextPage}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border disabled:opacity-30"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
