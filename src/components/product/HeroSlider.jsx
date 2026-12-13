'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cx } from '@/lib/format';

export default function HeroSlider({ images, intervalMs = 5000, className = '', children }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <section className={cx('relative flex items-end overflow-hidden', className)}>
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          priority={i === 0}
          className={cx(
            'object-cover object-[center_20%] transition-opacity duration-1000 ease-in-out',
            i === activeIndex ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/5" />

      {children}

      {images.length > 1 && (
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cx(
                'h-1.5 rounded-full transition-all',
                i === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/75'
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
