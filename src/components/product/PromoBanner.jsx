'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import bannersService from '@/services/banners';
import { cx } from '@/lib/format';

const FALLBACK_BANNER = {
  title: 'New season, new essentials',
  subtitle: 'Discover fresh arrivals crafted for everyday elegance.',
  image: { url: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80' },
  link: '/products',
  buttonText: 'Shop now',
};

/**
 * When `children` is passed, the fetched/fallback banner supplies only the
 * backdrop image — the caller's own markup replaces the default
 * title/subtitle/button block and the banner is never a clickable Link
 * (used to fold page-specific hero copy into the banner instead of
 * stacking a separate hero section above it).
 */
export default function PromoBanner({ className, minHeightClass = 'min-h-[144px] sm:min-h-[176px]', align = 'left', children }) {
  const [banner, setBanner] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    bannersService
      .list()
      .then((res) => {
        if (cancelled) return;
        setBanner(res.data.data.banners?.[0] || null);
      })
      .catch(() => {
        if (!cancelled) setBanner(null);
      })
      .finally(() => {
        if (!cancelled) setStatus('done');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'loading') {
    return <div className={cx('skeleton w-full rounded-lg', minHeightClass, className)} />;
  }

  const activeBanner = banner || FALLBACK_BANNER;
  const hasCustomContent = Boolean(children);
  const Wrapper = !hasCustomContent && activeBanner.link ? Link : 'div';
  const wrapperProps = !hasCustomContent && activeBanner.link ? { href: activeBanner.link } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cx(
        'group relative flex items-center overflow-hidden rounded-lg bg-primary',
        minHeightClass,
        align === 'center' && 'justify-center text-center',
        className
      )}
    >
      <Image
        src={activeBanner.image.url}
        alt={activeBanner.title}
        fill
        sizes="100vw"
        className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className={cx(
          'absolute inset-0',
          align === 'center'
            ? 'bg-gradient-to-b from-primary/90 via-primary/70 to-primary/90'
            : 'bg-gradient-to-r from-primary via-primary/70 to-primary/10'
        )}
      />

      {hasCustomContent ? (
        <div className="relative z-10 w-full px-6 py-10 sm:px-10">{children}</div>
      ) : (
        <div className="relative z-10 max-w-lg px-6 py-6 sm:px-10">
          <h2 className="font-display text-xl leading-tight text-white sm:text-2xl">{activeBanner.title}</h2>
          {activeBanner.subtitle && <p className="mt-2 text-sm text-white/80">{activeBanner.subtitle}</p>}
          {activeBanner.buttonText && (
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-sm font-medium text-ink transition-colors group-hover:bg-accent-light">
              {activeBanner.buttonText} <ArrowRight className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      )}
    </Wrapper>
  );
}
