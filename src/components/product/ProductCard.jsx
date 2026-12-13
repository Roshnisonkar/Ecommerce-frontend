'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import PriceTag from '@/components/ui/PriceTag';
import RatingStars from '@/components/ui/RatingStars';
import { toggleWishlistItem } from '@/store/slices/wishlistSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { openQuickView } from '@/store/slices/uiSlice';
import useAuth from '@/hooks/useAuth';
import { cx } from '@/lib/format';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const wishlistIds = useSelector((state) => state.wishlist.wishlist.products?.map((p) => p._id || p));
  const isInWishlist = wishlistIds?.includes(product._id);
  const cartItems = useSelector((state) => state.cart.cart.items);
  const isInCart = cartItems?.some((item) => {
    const itemProductId = item.product?._id || item.product;
    return itemProductId === product._id && !item.variant;
  });

  const discountPercentage =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please log in to save items to your wishlist.');
      return;
    }
    dispatch(toggleWishlistItem({ productId: product._id, isInWishlist }));
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please log in to add items to your cart.');
      return;
    }
    if (product.hasVariants) {
      dispatch(openQuickView(product.slug));
      return;
    }
    dispatch(addToCart({ product: product._id, quantity: 1 }))
      .unwrap()
      .then(() => toast.success('Added to cart.'))
      .catch((err) => toast.error(err));
  };

  const image = product.images?.[0]?.url;

  return (
    <div className="group flex flex-col overflow-hidden rounded-md border border-border bg-surface transition-shadow duration-300 hover:shadow-lift">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-ink/5">
        {image && (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <button
          onClick={handleWishlistToggle}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white"
        >
          <Heart className={cx('h-4 w-4', isInWishlist && 'fill-accent text-accent')} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-ink line-clamp-1 transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
          {discountPercentage > 0 && (
            <span className="rounded-full bg-accent-light px-2 py-0.5 text-[11px] font-medium text-primary">
              {discountPercentage}% OFF
            </span>
          )}
        </div>

        <RatingStars rating={product.ratingsAverage} count={product.ratingsCount} size={12} />

        {isInCart ? (
          <Link
            href="/cart"
            className="mt-2 block w-full rounded-md border border-primary py-2.5 text-center text-xs font-medium text-primary transition-colors hover:bg-accent-light"
          >
            Go to cart
          </Link>
        ) : (
          <button
            onClick={handleQuickAdd}
            className="mt-2 w-full rounded-md bg-primary py-2.5 text-xs font-medium text-white transition-colors hover:bg-primary-dark"
          >
            {product.hasVariants ? 'Select options' : 'Add to Cart'}
          </button>
        )}
      </div>
    </div>
  );
}
