'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, CreditCard, MapPin, Package, Printer } from 'lucide-react';
import toast from 'react-hot-toast';
import ordersService from '@/services/orders';
import paymentsService from '@/services/payments';
import { openRazorpayCheckout } from '@/lib/razorpay';
import useAuth from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/States';
import { formatCurrency, formatDate } from '@/lib/format';
import { STATUS_BADGE, PAYMENT_BADGE, formatStatusLabel as formatLabel } from '@/lib/orderStatus';

export default function OrderConfirmationView({ orderId }) {
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [isRetrying, setIsRetrying] = useState(false);

  const load = () => {
    setStatus('loading');
    ordersService
      .getMyOrderById(orderId)
      .then((res) => {
        setOrder(res.data.data.order);
        setItems(res.data.data.items);
        setStatus('succeeded');
      })
      .catch(() => setStatus('failed'));
  };

  useEffect(load, [orderId]);

  const canRetryPayment =
    order && order.paymentMethod !== 'cod' && ['pending', 'failed'].includes(order.paymentStatus);

  const handleRetryPayment = async () => {
    setIsRetrying(true);
    try {
      const { data } = await paymentsService.createRazorpayOrder(order._id);
      await openRazorpayCheckout({
        session: data.data,
        user,
        onSuccess: async ({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) => {
          try {
            await paymentsService.confirm({
              orderId: order._id,
              razorpayOrderId,
              razorpayPaymentId,
              razorpaySignature,
            });
            toast.success('Payment successful.');
          } catch (err) {
            toast.error('Payment verification failed. Please contact support.');
          }
          load();
        },
        onFailure: (reason) => {
          paymentsService.markFailed(order._id, reason).catch(() => {});
        },
        onDismiss: () => {
          toast.error('Payment was not completed.');
        },
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not start the payment.');
    } finally {
      setIsRetrying(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="container max-w-3xl py-10">
        <div className="skeleton mx-auto h-16 w-16 rounded-full" />
        <div className="skeleton mx-auto mt-4 h-6 w-48 rounded" />
        <div className="skeleton mt-10 h-72 w-full rounded-lg" />
      </div>
    );
  }

  if (status === 'failed' || !order) {
    return (
      <div className="container py-10">
        <ErrorState title="Order not found" onRetry={load} />
      </div>
    );
  }

  const { subtotal = 0, discount = 0, shippingFee = 0, tax = 0, total = 0 } = order.pricing || {};

  return (
    <div className="container max-w-3xl py-10">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-8 w-8 text-success" strokeWidth={1.5} />
        </div>
        <h1 className="mt-4 font-display text-3xl text-ink">Order confirmed</h1>
        <p className="mt-2 text-sm text-muted">
          Thanks for your order — a confirmation has been sent to your email.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-border bg-surface shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-border p-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">Order number</p>
            <p className="mt-1 font-display text-lg text-ink">{order.orderNumber}</p>
            <p className="mt-1 text-xs text-muted">Placed on {formatDate(order.createdAt)}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={STATUS_BADGE[order.status] || 'badge-muted'}>
              {formatLabel(order.status)}
            </span>
            <span className={PAYMENT_BADGE[order.paymentStatus] || 'badge-muted'}>
              {formatLabel(order.paymentStatus)}
            </span>
            <button
              onClick={() => window.print()}
              aria-label="Print receipt"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted hover:border-ink/30 hover:text-ink print:hidden"
            >
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <h2 className="flex items-center gap-2 text-sm font-medium text-ink">
            <Package className="h-4 w-4 text-muted" strokeWidth={1.5} />
            Items
          </h2>
          <ul className="mt-4 divide-y divide-border">
            {items.map((item) => (
              <li key={item._id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md border border-border bg-ink/5">
                  {item.imageSnapshot && (
                    <Image
                      src={item.imageSnapshot}
                      alt={item.nameSnapshot}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-medium text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{item.nameSnapshot}</p>
                    {item.attributesSnapshot && Object.keys(item.attributesSnapshot).length > 0 && (
                      <p className="mt-1 text-xs text-muted">
                        {Object.entries(item.attributesSnapshot).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-muted">
                      {formatCurrency(item.priceAtPurchase)} × {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-ink">{formatCurrency(item.subtotal)}</span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-dashed border-border pt-4 text-sm">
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
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="text-ink">{shippingFee > 0 ? formatCurrency(shippingFee) : 'Free'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Tax</dt>
              <dd className="text-ink">{formatCurrency(tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-dashed border-border pt-3 text-base font-medium">
              <dt className="text-ink">Total paid</dt>
              <dd className="font-display text-xl text-ink">{formatCurrency(total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="flex items-center gap-2 text-sm font-medium text-ink">
            <MapPin className="h-4 w-4 text-muted" strokeWidth={1.5} />
            Shipping address
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <span className="text-ink">{order.shippingAddress?.fullName}</span>
            <br />
            {order.shippingAddress?.line1}
            {order.shippingAddress?.line2 ? `, ${order.shippingAddress.line2}` : ''}
            <br />
            {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
            <br />
            {order.shippingAddress?.country}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="flex items-center gap-2 text-sm font-medium text-ink">
            <CreditCard className="h-4 w-4 text-muted" strokeWidth={1.5} />
            Payment
          </h3>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Method</dt>
              <dd className="capitalize text-ink">{formatLabel(order.paymentMethod)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Status</dt>
              <dd>
                <span className={PAYMENT_BADGE[order.paymentStatus] || 'badge-muted'}>
                  {formatLabel(order.paymentStatus)}
                </span>
              </dd>
            </div>
          </dl>

          {canRetryPayment && (
            <div className="mt-4 rounded-md bg-warning/10 p-3">
              <p className="flex items-center gap-1.5 text-xs text-warning">
                <AlertTriangle className="h-3.5 w-3.5" />
                {order.paymentStatus === 'failed' ? 'Payment failed.' : 'Payment not completed.'}
              </p>
              <Button onClick={handleRetryPayment} isLoading={isRetrying} className="mt-3 w-full">
                Retry payment
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 print:hidden sm:flex-row sm:justify-center">
        <Link href="/account" className="btn-secondary">
          View my account
        </Link>
        <Link href="/products" className="btn-primary">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
