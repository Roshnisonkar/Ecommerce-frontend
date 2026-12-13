'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import PriceTag from '@/components/ui/PriceTag';
import RatingStars from '@/components/ui/RatingStars';
import QuantityStepper from '@/components/ui/QuantityStepper';
import Button from '@/components/ui/Button';
import ProductCarousel from '@/components/product/ProductCarousel';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleWishlistItem } from '@/store/slices/wishlistSlice';
import useAuth from '@/hooks/useAuth';
import { cx } from '@/lib/format';

const groupVariantAttributes = (variants) => {
  const keys = new Set();
  variants.forEach((v) => Object.keys(v.attributes || {}).forEach((k) => keys.add(k)));
  const options = {};
  keys.forEach((key) => {
    options[key] = [...new Set(variants.map((v) => v.attributes?.[key]).filter(Boolean))];
  });
  return options;
};

const findMatchingVariant = (variants, selection) => {
  return variants.find((v) =>
    Object.entries(selection).every(([key, value]) => v.attributes?.[key] === value)
  );
};

export default function ProductDetailView({ product, related }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const wishlistIds = useSelector((state) => state.wishlist.wishlist.products?.map((p) => p._id || p));
  const cartItems = useSelector((state) => state.cart.cart.items);

  const [selection, setSelection] = useState({});
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const variantOptions = useMemo(
    () => (product.hasVariants ? groupVariantAttributes(product.variants || []) : {}),
    [product]
  );

  const selectedVariant = useMemo(() => {
    if (!product.hasVariants) return null;
    return findMatchingVariant(product.variants || [], selection) || null;
  }, [product, selection]);

  const isInWishlist = wishlistIds?.includes(product._id);
  const needsSelection = product.hasVariants && Object.keys(variantOptions).length > Object.keys(selection).length;
  const price = selectedVariant?.price ?? product.price;
  const compareAtPrice = selectedVariant?.compareAtPrice ?? product.compareAtPrice;
  const stock = product.hasVariants ? selectedVariant?.stock ?? 0 : product.stock;
  const images = (selectedVariant?.images?.length ? selectedVariant.images : product.images) || [];
  const outOfStock = product.hasVariants ? !selectedVariant || stock <= 0 : stock <= 0;
  const isInCart = cartItems?.some((item) => {
    const itemProductId = item.product?._id || item.product;
    if (itemProductId !== product._id) return false;
    if (product.hasVariants) {
      const itemVariantId = item.variant?._id || item.variant;
      return Boolean(selectedVariant) && itemVariantId === selectedVariant._id;
    }
    return !item.variant;
  });

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to save items to your wishlist.');
      return;
    }
    dispatch(toggleWishlistItem({ productId: product._id, isInWishlist }));
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please log in to add items to your cart.');
      return;
    }
    if (needsSelection) {
      toast.error('Please select ' + Object.keys(variantOptions).find((k) => !selection[k]));
      return;
    }
    setIsAdding(true);
    dispatch(addToCart({ product: product._id, variant: selectedVariant?._id, quantity }))
      .unwrap()
      .then(() => toast.success('Added to cart.'))
      .catch((err) => toast.error(err))
      .finally(() => setIsAdding(false));
  };

  return (
    <div className="container py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-md bg-ink/5">
            {images[activeImage] && (
              <Image
                src={images[activeImage].url}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {images.map((img, i) => (
                <button
                  key={img.url}
                  onClick={() => setActiveImage(i)}
                  className={cx(
                    'relative h-16 w-16 shrink-0 overflow-hidden rounded-sm bg-ink/5 ring-1',
                    i === activeImage ? 'ring-ink' : 'ring-transparent'
                  )}
                >
                  <Image src={img.url} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {product.brand?.name && (
            <p className="text-sm uppercase tracking-wide text-muted">{product.brand.name}</p>
          )}
          <h1 className="mt-1 font-display text-3xl text-ink">{product.name}</h1>
          <div className="mt-2">
            <RatingStars rating={product.ratingsAverage} count={product.ratingsCount} />
          </div>
          <div className="mt-4">
            <PriceTag price={price} compareAtPrice={compareAtPrice} size="lg" />
          </div>

          {product.shortDescription && (
            <p className="mt-4 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
          )}

          {Object.entries(variantOptions).map(([key, values]) => (
            <div key={key} className="mt-6">
              <h3 className="text-sm font-medium capitalize text-ink">{key}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {values.map((value) => (
                  <button
                    key={value}
                    onClick={() => setSelection((prev) => ({ ...prev, [key]: value }))}
                    className={cx(
                      'rounded-md border px-3.5 py-2 text-sm',
                      selection[key] === value
                        ? 'border-ink bg-ink text-white'
                        : 'border-border text-ink hover:border-ink'
                    )}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-6 flex items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(stock, 1)} disabled={outOfStock} />
            {!outOfStock ? (
              stock <= 5 && <span className="text-xs text-warning">Only {stock} left</span>
            ) : (
              <span className="text-xs text-error">Out of stock</span>
            )}
          </div>

          <div className="mt-6 flex gap-3">
            {isInCart ? (
              <Button as={Link} href="/cart" variant="secondary" className="flex-1">
                Go to cart
              </Button>
            ) : (
              <Button
                onClick={handleAddToCart}
                isLoading={isAdding}
                disabled={outOfStock || needsSelection}
                className="flex-1"
              >
                {needsSelection ? 'Select options' : outOfStock ? 'Out of stock' : 'Add to cart'}
              </Button>
            )}
            <button
              onClick={handleWishlistToggle}
              aria-label="Toggle wishlist"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-ink hover:border-ink"
            >
              <Heart className={cx('h-4 w-4', isInWishlist && 'fill-accent text-accent')} />
            </button>
          </div>

          {product.description && (
            <div className="mt-8 border-t border-border pt-6">
              <h3 className="text-sm font-medium text-ink">Description</h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">{product.description}</p>
            </div>
          )}

          {product.specifications?.length > 0 && (
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="text-sm font-medium text-ink">Specifications</h3>
              <dl className="mt-3 space-y-2">
                {product.specifications.map((spec) => (
                  <div key={spec.key} className="flex justify-between text-sm">
                    <dt className="text-muted">{spec.key}</dt>
                    <dd className="text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 font-display text-2xl text-ink">You may also like</h2>
          <ProductCarousel products={related} />
        </section>
      )}
    </div>
  );
}
