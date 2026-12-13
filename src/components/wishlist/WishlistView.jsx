'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '@/hooks/useAuth';
import { fetchWishlist } from '@/store/slices/wishlistSlice';
import ProductCard from '@/components/product/ProductCard';
import { EmptyState } from '@/components/ui/States';

export default function WishlistView() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const { wishlist, status } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchWishlist());
  }, [isAuthenticated, dispatch]);

  if (status === 'loading' && !wishlist.products?.length) {
    return (
      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton aspect-square w-full rounded-md" />
        ))}
      </div>
    );
  }

  const products = wishlist.products || [];

  if (products.length === 0) {
    return (
      <EmptyState
        icon="wishlist"
        title="Your wishlist is empty"
        description="Save items you love for later by tapping the heart icon on any product."
        actionLabel="Continue shopping"
        actionHref="/products"
      />
    );
  }

  return (
    <div>
      <h2 className="font-display text-lg text-ink">Your wishlist</h2>
      <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
