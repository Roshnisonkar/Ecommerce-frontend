'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import categoriesService from '@/services/categories';
import subcategoriesService from '@/services/subcategories';
import productsService from '@/services/products';
import { formatCurrency, cx } from '@/lib/format';

const PRODUCT_LIMIT = 4;

const ProductThumb = ({ product }) => {
  const image = product.images?.[0]?.url;
  return (
    <Link href={`/products/${product.slug}`} className="group flex items-center gap-3">
      <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-sm bg-ink/5">
        {image && (
          <Image src={image} alt={product.name} fill sizes="48px" className="object-cover" />
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm text-ink group-hover:text-primary">{product.name}</p>
        <p className="mt-0.5 text-xs text-muted">{formatCurrency(product.price)}</p>
      </div>
    </Link>
  );
};

export default function MegaMenu({ label = 'Shop', onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subcategoriesByParent, setSubcategoriesByParent] = useState({});
  const [menProducts, setMenProducts] = useState([]);
  const [womenProducts, setWomenProducts] = useState([]);
  const [kidsProducts, setKidsProducts] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const closeTimeout = useRef(null);

  useEffect(() => () => clearTimeout(closeTimeout.current), []);

  const loadPanelData = () => {
    if (hasLoaded) return;
    setHasLoaded(true);
    categoriesService
      .list()
      .then((res) => setCategories(res.data.data.categories || []))
      .catch(() => setCategories([]));
    subcategoriesService
      .list()
      .then((res) => {
        const grouped = {};
        (res.data.data.subcategories || []).forEach((sub) => {
          if (!grouped[sub.parent]) grouped[sub.parent] = [];
          grouped[sub.parent].push(sub);
        });
        setSubcategoriesByParent(grouped);
      })
      .catch(() => setSubcategoriesByParent({}));
    productsService
      .list({ category: 'men', limit: PRODUCT_LIMIT })
      .then((res) => setMenProducts(res.data.data.products || []))
      .catch(() => setMenProducts([]));
    productsService
      .list({ category: 'women', limit: PRODUCT_LIMIT })
      .then((res) => setWomenProducts(res.data.data.products || []))
      .catch(() => setWomenProducts([]));
    productsService
      .list({ category: 'kids', limit: PRODUCT_LIMIT })
      .then((res) => setKidsProducts(res.data.data.products || []))
      .catch(() => setKidsProducts([]));
  };

  const open = () => {
    clearTimeout(closeTimeout.current);
    loadPanelData();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    closeTimeout.current = setTimeout(() => setIsOpen(false), 150);
  };

  const close = () => {
    clearTimeout(closeTimeout.current);
    setIsOpen(false);
  };

  return (
    <div className="relative" onMouseEnter={open} onMouseLeave={scheduleClose}>
      <Link
        href="/products"
        className="flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-white"
        aria-expanded={isOpen}
      >
        {label}
        <ChevronDown className={cx('h-3.5 w-3.5 transition-transform', isOpen && 'rotate-180')} />
      </Link>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-3 w-[min(90vw,860px)] rounded-lg border border-border bg-surface shadow-lift">
          <div className="p-8">
            <div className="grid grid-cols-4 gap-8">
              <div>
                <p className="mb-4 text-xs font-medium uppercase tracking-wide text-muted">
                  Shop by Category
                </p>
                <ul className="space-y-2.5">
                  {categories.length === 0 &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <li key={i} className="skeleton h-4 w-24 rounded" />
                    ))}
                  {categories.map((cat) => (
                    <li key={cat._id}>
                      <Link
                        href={`/products?category=${cat.slug}`}
                        onClick={() => {
                          close();
                          onNavigate?.();
                        }}
                        className="text-sm text-ink/80 hover:text-ink"
                      >
                        {cat.name}
                        {typeof cat.productCount === 'number' && (
                          <span className="ml-1.5 text-xs text-muted">({cat.productCount})</span>
                        )}
                      </Link>
                      {subcategoriesByParent[cat._id]?.length > 0 && (
                        <ul className="mt-1.5 space-y-1.5 border-l border-border pl-3">
                          {subcategoriesByParent[cat._id].map((sub) => (
                            <li key={sub._id}>
                              <Link
                                href={`/products?category=${sub.slug}`}
                                onClick={() => {
                                  close();
                                  onNavigate?.();
                                }}
                                className="text-xs text-muted hover:text-ink"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Men</p>
                  <Link
                    href="/products?category=men"
                    onClick={() => {
                      close();
                      onNavigate?.();
                    }}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Shop all
                  </Link>
                </div>
                <div className="space-y-3">
                  {menProducts.length === 0 &&
                    Array.from({ length: PRODUCT_LIMIT }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="skeleton h-14 w-12 shrink-0 rounded-sm" />
                        <div className="space-y-1.5">
                          <div className="skeleton h-3 w-24 rounded" />
                          <div className="skeleton h-3 w-14 rounded" />
                        </div>
                      </div>
                    ))}
                  {menProducts.map((product) => (
                    <ProductThumb key={product._id} product={product} />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Women</p>
                  <Link
                    href="/products?category=women"
                    onClick={() => {
                      close();
                      onNavigate?.();
                    }}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Shop all
                  </Link>
                </div>
                <div className="space-y-3">
                  {womenProducts.length === 0 &&
                    Array.from({ length: PRODUCT_LIMIT }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="skeleton h-14 w-12 shrink-0 rounded-sm" />
                        <div className="space-y-1.5">
                          <div className="skeleton h-3 w-24 rounded" />
                          <div className="skeleton h-3 w-14 rounded" />
                        </div>
                      </div>
                    ))}
                  {womenProducts.map((product) => (
                    <ProductThumb key={product._id} product={product} />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Kids</p>
                  <Link
                    href="/products?category=kids"
                    onClick={() => {
                      close();
                      onNavigate?.();
                    }}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Shop all
                  </Link>
                </div>
                <div className="space-y-3">
                  {kidsProducts.length === 0 &&
                    Array.from({ length: PRODUCT_LIMIT }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="skeleton h-14 w-12 shrink-0 rounded-sm" />
                        <div className="space-y-1.5">
                          <div className="skeleton h-3 w-24 rounded" />
                          <div className="skeleton h-3 w-14 rounded" />
                        </div>
                      </div>
                    ))}
                  {kidsProducts.map((product) => (
                    <ProductThumb key={product._id} product={product} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

