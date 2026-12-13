'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductCarousel({ products = [] }) {
  const scrollRef = useRef(null);

  const scrollBy = (amount) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!products.length) return null;

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div key={product._id} className="w-44 shrink-0 sm:w-56">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      <button
        onClick={() => scrollBy(-400)}
        aria-label="Scroll left"
        className="absolute -left-4 top-1/3 hidden h-9 w-9 items-center justify-center rounded-full bg-surface shadow-soft lg:flex"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={() => scrollBy(400)}
        aria-label="Scroll right"
        className="absolute -right-4 top-1/3 hidden h-9 w-9 items-center justify-center rounded-full bg-surface shadow-soft lg:flex"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
