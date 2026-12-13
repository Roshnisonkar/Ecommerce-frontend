'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Search, TrendingUp, X } from 'lucide-react';
import categoriesService from '@/services/categories';
import productsService from '@/services/products';
import ProductCarousel from '@/components/product/ProductCarousel';
import { formatCurrency } from '@/lib/format';

const MIN_QUERY_LENGTH = 2;
const RESULT_LIMIT = 8;
const DEBOUNCE_MS = 300;

const SearchModal = ({ onClose }) => {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState('idle'); // idle | loading | succeeded
  const [categories, setCategories] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [discoverStatus, setDiscoverStatus] = useState('loading');

  useEffect(() => {
    inputRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    Promise.all([categoriesService.list(), productsService.getFeatured()])
      .then(([catsRes, featuredRes]) => {
        setCategories(catsRes.data.data.categories || []);
        setRecommended(featuredRes.data.data.products || []);
        setDiscoverStatus('succeeded');
      })
      .catch(() => setDiscoverStatus('failed'));
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setSearchStatus('idle');
      return undefined;
    }
    setSearchStatus('loading');
    const timeout = setTimeout(() => {
      productsService
        .list({ search: trimmed, limit: RESULT_LIMIT })
        .then((res) => setResults(res.data.data.products))
        .catch(() => setResults([]))
        .finally(() => setSearchStatus('succeeded'));
    }, DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const goToResults = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  const handleSelectProduct = (slug) => {
    router.push(`/products/${slug}`);
    onClose();
  };

  const isSearching = query.trim().length >= MIN_QUERY_LENGTH;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/50 px-4 pb-10 pt-20 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-lg bg-surface shadow-lift">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToResults(query);
          }}
          className="flex items-center gap-3 border-b border-border px-5 py-4"
        >
          <Search className="h-5 w-5 shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, materials, categories…"
            className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 rounded-full p-1 text-muted hover:bg-ink/5 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="max-h-[70vh] overflow-y-auto p-5">
          {isSearching ? (
            searchStatus === 'loading' && results.length === 0 ? (
              <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching…
              </div>
            ) : results.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted">
                No products found for &quot;{query.trim()}&quot;
              </p>
            ) : (
              <>
                <ul className="divide-y divide-border">
                  {results.map((product) => (
                    <li key={product._id}>
                      <button
                        type="button"
                        onClick={() => handleSelectProduct(product.slug)}
                        className="flex w-full items-center gap-4 py-3 text-left hover:bg-ink/5"
                      >
                        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-sm bg-ink/5">
                          {product.images?.[0]?.url && (
                            <Image
                              src={product.images[0].url}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-ink">{product.name}</p>
                          <p className="mt-0.5 text-xs text-muted">{formatCurrency(product.price)}</p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => goToResults(query)}
                  className="mt-3 w-full rounded-md border border-border py-3 text-center text-sm font-medium text-ink hover:bg-ink/5"
                >
                  View all results for &quot;{query.trim()}&quot;
                </button>
              </>
            )
          ) : (
            <>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Popular categories
                </p>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {(discoverStatus === 'loading' ? Array.from({ length: 4 }) : categories).map((cat, i) =>
                    cat ? (
                      <Link
                        key={cat._id}
                        href={`/products?category=${cat._id}`}
                        onClick={onClose}
                        className="shrink-0 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-white"
                      >
                        {cat.name}
                      </Link>
                    ) : (
                      <span key={i} className="skeleton h-9 w-28 shrink-0 rounded-full" />
                    )
                  )}
                </div>
              </div>

              <div className="mt-8">
                <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Recommended for you
                </p>
                <div className="mt-3">
                  {discoverStatus === 'loading' ? (
                    <div className="flex gap-5">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="skeleton h-56 w-40 shrink-0 rounded-md" />
                      ))}
                    </div>
                  ) : (
                    <ProductCarousel products={recommended} />
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default function SearchBar({ className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Search"
        className={`rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white ${className}`}
      >
        <Search className="h-[18px] w-[18px]" />
      </button>
      {mounted && isOpen && createPortal(<SearchModal onClose={() => setIsOpen(false)} />, document.body)}
    </>
  );
}
