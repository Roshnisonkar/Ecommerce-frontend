'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  Banknote,
  CreditCard,
  Landmark,
  Lock,
  MapPin,
  Smartphone,
  Truck,
  Wallet,
  Zap,
} from 'lucide-react';
import useAuth from '@/hooks/useAuth';
import useCart from '@/hooks/useCart';
import usersService from '@/services/users';
import ordersService from '@/services/orders';
import paymentsService from '@/services/payments';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { fetchCart } from '@/store/slices/cartSlice';
import { useDispatch } from 'react-redux';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { EmptyState } from '@/components/ui/States';
import { cx, formatCurrency } from '@/lib/format';

const PAYMENT_METHODS = [
  { value: 'cod', label: 'Cash on delivery', icon: Banknote },
  { value: 'card', label: 'Credit / debit card', icon: CreditCard },
  { value: 'upi', label: 'UPI', icon: Smartphone },
  { value: 'netbanking', label: 'Net banking', icon: Landmark },
  { value: 'wallet', label: 'Wallet', icon: Wallet },
];

const DELIVERY_METHODS = [
  { value: 'standard', label: 'Standard delivery', hint: '₹49 · free over ₹999 · 4–6 days', icon: Truck },
  { value: 'express', label: 'Express delivery', hint: '₹149 · 1–2 days', icon: Zap },
];

const AddressForm = ({ onCreated, onCancel }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { label: 'home', country: 'India', isDefault: false },
  });

  const onSubmit = async (values) => {
    try {
      const { data } = await usersService.createAddress(values);
      toast.success('Address saved.');
      onCreated(data.data.address);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not save address.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4 rounded-lg border border-border bg-surface p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Full name" {...register('fullName', { required: 'Required', minLength: 2 })} error={errors.fullName?.message} />
        <Input label="Phone" {...register('phone', { required: 'Required', minLength: 6 })} error={errors.phone?.message} />
      </div>
      <Input label="Address line 1" {...register('line1', { required: 'Required' })} error={errors.line1?.message} />
      <Input label="Address line 2 (optional)" {...register('line2')} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input label="City" {...register('city', { required: 'Required' })} error={errors.city?.message} />
        <Input label="State" {...register('state', { required: 'Required' })} error={errors.state?.message} />
        <Input label="Postal code" {...register('postalCode', { required: 'Required' })} error={errors.postalCode?.message} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Country" {...register('country', { required: 'Required' })} error={errors.country?.message} />
        <Select label="Type" {...register('label')}>
          <option value="home">Home</option>
          <option value="work">Work</option>
          <option value="other">Other</option>
        </Select>
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" isLoading={isSubmitting}>Save address</Button>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
};

export default function CheckoutView() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading: authLoading, user } = useAuth();
  const { cart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [addressesLoaded, setAddressesLoaded] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [notes, setNotes] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login?redirect=/checkout');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    usersService
      .listAddresses()
      .then((res) => {
        const list = res.data.data.addresses;
        setAddresses(list);
        const defaultAddress = list.find((a) => a.isDefault) || list[0];
        if (defaultAddress) setSelectedAddressId(defaultAddress._id);
        setShowAddressForm(list.length === 0);
      })
      .finally(() => setAddressesLoaded(true));
  }, [isAuthenticated]);

  if (authLoading || !isAuthenticated) {
    return (
      <div className="container py-10">
        <div className="skeleton mb-8 h-8 w-40 rounded" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            <div className="skeleton h-40 w-full rounded-lg" />
            <div className="skeleton h-32 w-full rounded-lg" />
            <div className="skeleton h-32 w-full rounded-lg" />
          </div>
          <div className="skeleton h-80 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  const items = cart.items || [];

  if (items.length === 0) {
    return (
      <div className="container py-10">
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          description="Add something to your cart before checking out."
          actionLabel="Continue shopping"
          actionHref="/products"
        />
      </div>
    );
  }

  const handleAddressCreated = (address) => {
    setAddresses((prev) => [...prev, address]);
    setSelectedAddressId(address._id);
    setShowAddressForm(false);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.error('Please select a delivery address.');
      return;
    }
    setIsPlacingOrder(true);

    let order;
    try {
      const res = await ordersService.checkout({
        addressId: selectedAddressId,
        paymentMethod,
        deliveryMethod,
        notes: notes || undefined,
      });
      order = res.data.data.order;
      dispatch(fetchCart());
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not place order.');
      setIsPlacingOrder(false);
      return;
    }

    if (paymentMethod === 'cod') {
      toast.success('Order placed.');
      router.push(`/orders/${order._id}`);
      setIsPlacingOrder(false);
      return;
    }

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
            toast.success('Payment successful. Order placed.');
          } catch (err) {
            toast.error('Payment verification failed. Please contact support.');
          }
          router.push(`/orders/${order._id}`);
        },
        onFailure: (reason) => {
          paymentsService.markFailed(order._id, reason).catch(() => {});
        },
        onDismiss: () => {
          paymentsService.markFailed(order._id, 'Payment cancelled by customer').catch(() => {});
          toast.error('Payment was not completed. You can retry from your order page.');
          router.push(`/orders/${order._id}`);
        },
      });
    } catch (err) {
      toast.error(err?.message || 'Could not start the payment. You can retry from your order page.');
      router.push(`/orders/${order._id}`);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const { subtotal = 0, discount = 0, total = 0 } = cart.pricing || {};

  return (
    <div className="container py-10">
      <div className="flex items-center gap-2">
        <h1 className="font-display text-3xl text-ink">Checkout</h1>
        <span className="ml-1 flex items-center gap-1 text-xs text-muted">
          <Lock className="h-3 w-3" />
          Secure
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <section className="rounded-lg border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white">
                1
              </span>
              <h2 className="font-display text-lg text-ink">Delivery address</h2>
            </div>

            {addressesLoaded && addresses.length > 0 && (
              <div className="mt-4 space-y-3">
                {addresses.map((address) => (
                  <label
                    key={address._id}
                    className={cx(
                      'flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors',
                      selectedAddressId === address._id
                        ? 'border-primary bg-accent-light/40 ring-1 ring-primary'
                        : 'border-border hover:border-ink/30'
                    )}
                  >
                    <input
                      type="radio"
                      name="address"
                      className="mt-1 accent-primary"
                      checked={selectedAddressId === address._id}
                      onChange={() => setSelectedAddressId(address._id)}
                    />
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                    <div className="text-sm">
                      <p className="font-medium text-ink">
                        {address.fullName} <span className="text-muted">· {address.phone}</span>
                      </p>
                      <p className="mt-1 text-muted">
                        {address.line1}
                        {address.line2 ? `, ${address.line2}` : ''}, {address.city}, {address.state}{' '}
                        {address.postalCode}, {address.country}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {!showAddressForm && (
              <button
                onClick={() => setShowAddressForm(true)}
                className="mt-4 text-sm font-medium text-accent hover:underline"
              >
                + Add a new address
              </button>
            )}

            {showAddressForm && (
              <AddressForm
                onCreated={handleAddressCreated}
                onCancel={() => setShowAddressForm(false)}
              />
            )}
          </section>

          <section className="rounded-lg border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white">
                2
              </span>
              <h2 className="font-display text-lg text-ink">Delivery method</h2>
            </div>
            <div className="mt-4 space-y-3">
              {DELIVERY_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={cx(
                    'flex cursor-pointer items-center justify-between gap-3 rounded-md border p-4 text-sm transition-colors',
                    deliveryMethod === method.value
                      ? 'border-primary bg-accent-light/40 ring-1 ring-primary'
                      : 'border-border hover:border-ink/30'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      className="accent-primary"
                      checked={deliveryMethod === method.value}
                      onChange={() => setDeliveryMethod(method.value)}
                    />
                    <method.icon className="h-4 w-4 text-muted" strokeWidth={1.5} />
                    <span className="text-ink">{method.label}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted sm:text-sm">{method.hint}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white">
                3
              </span>
              <h2 className="font-display text-lg text-ink">Payment method</h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={cx(
                    'flex cursor-pointer items-center gap-3 rounded-md border p-4 text-sm transition-colors',
                    paymentMethod === method.value
                      ? 'border-primary bg-accent-light/40 ring-1 ring-primary'
                      : 'border-border hover:border-ink/30'
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="accent-primary"
                    checked={paymentMethod === method.value}
                    onChange={() => setPaymentMethod(method.value)}
                  />
                  <method.icon className="h-4 w-4 text-muted" strokeWidth={1.5} />
                  <span className="text-ink">{method.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-border bg-surface p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white">
                4
              </span>
              <h2 className="font-display text-lg text-ink">Order notes (optional)</h2>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="Delivery instructions, gift notes, etc."
              className="input mt-4 resize-none"
            />
          </section>
        </div>

        <div className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-lg border border-border bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg text-ink">Order summary</h2>
            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => {
                const image = item.variant?.images?.[0]?.url || item.product?.images?.[0]?.url;
                return (
                  <li key={item._id} className="flex items-center gap-3">
                    <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm border border-border bg-ink/5">
                      {image && (
                        <Image src={image} alt={item.product?.name || ''} fill sizes="40px" className="object-cover" />
                      )}
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] font-medium text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <span className="min-w-0 flex-1 truncate text-sm text-muted">{item.product?.name}</span>
                    <span className="shrink-0 text-sm text-ink">{formatCurrency(item.lineTotal)}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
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
            <p className="mt-2 text-xs text-muted">Final shipping and tax are confirmed on the order.</p>
            <Button onClick={handlePlaceOrder} isLoading={isPlacingOrder} className="mt-6 w-full">
              Place order
            </Button>
            <Link href="/cart" className="mt-3 block text-center text-sm text-muted hover:text-ink">
              Back to cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
