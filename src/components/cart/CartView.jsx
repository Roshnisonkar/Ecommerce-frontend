'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { ArrowLeft, CheckCircle2, RotateCcw, ShieldCheck, Trash2, Truck, X } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '@/hooks/useAuth';
import useCart from '@/hooks/useCart';
import {
  fetchCart,
  updateCartItem,
  removeCartItem,
  applyCoupon,
  removeCoupon,
} from '@/store/slices/cartSlice';
import Button from '@/components/ui/Button';
import QuantityStepper from '@/components/ui/QuantityStepper';
import PriceTag from '@/components/ui/PriceTag';
import PromoBanner from '@/components/product/PromoBanner';
import { EmptyState } from '@/components/ui/States';
import { formatCurrency } from '@/lib/format';

const CartItemRow = ({ item }) => {
  const dispatch = useDispatch();
  const stock = item.variant ? item.variant.stock : item.product?.stock ?? 0;
  const image = item.variant?.images?.[0]?.url || item.product?.images?.[0]?.url;
  const attributes = item.variant?.attributes ? Object.entries(item.variant.attributes) : [];

  return (
    <div className="flex gap-4 p-5 sm:gap-5 sm:p-6">
      <Link
        href={`/products/${item.product?.slug}`}
        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-ink/5 sm:h-28 sm:w-24"
      >
        {image && <Image src={image} alt={item.product?.name || ''} fill sizes="96px" className="object-cover" />}
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link
                href={`/products/${item.product?.slug}`}
                className="font-medium text-ink hover:text-accent"
              >
                {item.product?.name}
              </Link>
              {attributes.length > 0 && (
                <p className="mt-1 text-xs text-muted">
                  {attributes.map(([k, v]) => `${k}: ${v}`).join(' · ')}
                </p>
              )}
            </div>
            <button
              onClick={() => dispatch(removeCartItem(item._id)).then(() => toast.success('Item removed.'))}
              aria-label="Remove item"
              className="shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-error/10 hover:text-error"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2">
            <PriceTag price={item.unitPrice} size="sm" />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <QuantityStepper
            value={item.quantity}
            max={Math.max(stock, 1)}
            onChange={(quantity) =>
              dispatch(updateCartItem({ itemId: item._id, quantity })).catch(() => toast.error('Could not update quantity.'))
            }
          />
          <span className="font-display text-lg text-ink">{formatCurrency(item.lineTotal)}</span>
        </div>
      </div>
    </div>
  );
};

export default function CartView() {
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { cart, isLoading } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchCart());
  }, [isAuthenticated, dispatch]);

  if (authLoading || (isAuthenticated && isLoading && !cart.items?.length)) {
    return (
      <div className="container py-10">
        <div className="skeleton mb-8 h-8 w-40 rounded" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
          <div className="divide-y divide-border rounded-lg border border-border bg-surface">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-5 p-6">
                <div className="skeleton h-28 w-24 shrink-0 rounded-md" />
                <div className="flex-1 space-y-3">
                  <div className="skeleton h-4 w-2/3 rounded" />
                  <div className="skeleton h-4 w-1/4 rounded" />
                  <div className="skeleton h-9 w-28 rounded" />
                </div>
              </div>
            ))}
          </div>
          <div className="skeleton h-72 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-10">
        <PromoBanner className="mb-8" />
        <EmptyState
          icon="cart"
          title="Log in to view your cart"
          description="Your cart is saved to your account so it's ready whenever you sign in."
          actionLabel="Log in"
          actionHref="/login?redirect=/cart"
        />
      </div>
    );
  }

  const items = cart.items || [];

  if (items.length === 0) {
    return (
      <div className="container py-10">
        <PromoBanner className="mb-8" />
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          description="Looks like you haven't added anything yet."
          actionLabel="Continue shopping"
          actionHref="/products"
        />
      </div>
    );
  }

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    setIsApplyingCoupon(true);
    dispatch(applyCoupon(couponCode.trim().toUpperCase()))
      .unwrap()
      .then(() => {
        toast.success('Coupon applied.');
        setCouponCode('');
      })
      .catch((err) => toast.error(err))
      .finally(() => setIsApplyingCoupon(false));
  };

  const { subtotal = 0, discount = 0, total = 0 } = cart.pricing || {};

  return (
    <div className="container py-10">
      <PromoBanner className="mb-8" />

      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Your cart</h1>
          <p className="mt-1 text-sm text-muted">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Link
          href="/products"
          className="hidden items-center gap-1.5 text-sm text-ink hover:text-accent sm:flex"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Continue shopping
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="divide-y divide-border rounded-lg border border-border bg-surface">
          {items.map((item) => (
            <CartItemRow key={item._id} item={item} />
          ))}
        </div>

        <div className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-lg border border-border bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg text-ink">Order summary</h2>

            {cart.coupon?.code ? (
              <div className="mt-4 flex items-center justify-between rounded-md bg-success/10 px-3 py-2.5 text-sm text-success">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  Coupon &quot;{cart.coupon.code}&quot; applied
                </span>
                <button
                  onClick={() => dispatch(removeCoupon())}
                  aria-label="Remove coupon"
                  className="rounded-full p-0.5 hover:bg-success/20"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="mt-4 flex gap-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon code"
                  className="input h-10 text-sm"
                />
                <Button
                  variant="secondary"
                  onClick={handleApplyCoupon}
                  isLoading={isApplyingCoupon}
                  className="shrink-0"
                >
                  Apply
                </Button>
              </div>
            )}

            <dl className="mt-6 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="text-ink">{formatCurrency(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-muted">Discount</dt>
                  <dd className="text-success">−{formatCurrency(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
                <dt className="text-ink">Total</dt>
                <dd className="font-display text-xl text-ink">{formatCurrency(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-muted">Shipping and taxes calculated at checkout.</p>

            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Checkout
            </Link>
          </div>

          <div className="flex items-center justify-around rounded-lg border border-border bg-surface px-4 py-4 text-center">
            <div className="flex flex-col items-center gap-1.5 text-muted">
              <Truck className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <span className="text-[11px]">Free shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-muted">
              <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <span className="text-[11px]">Secure checkout</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-muted">
              <RotateCcw className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <span className="text-[11px]">Easy returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
