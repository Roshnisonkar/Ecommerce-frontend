'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Camera, Heart, Package } from 'lucide-react';
import { fetchCurrentUser } from '@/store/slices/authSlice';
import usersService from '@/services/users';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { ErrorState } from '@/components/ui/States';
import { formatCurrency, formatDate } from '@/lib/format';
import { STATUS_BADGE, formatStatusLabel } from '@/lib/orderStatus';

export default function AccountDashboardView() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [dashboard, setDashboard] = useState(null);
  const [status, setStatus] = useState('loading');
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({ defaultValues: { name: '', phone: '' } });

  const load = () => {
    setStatus('loading');
    usersService
      .getDashboard()
      .then((res) => {
        setDashboard(res.data.data);
        reset({
          name: res.data.data.accountInfo?.name || '',
          phone: res.data.data.accountInfo?.phone || '',
        });
        setStatus('succeeded');
      })
      .catch(() => setStatus('failed'));
  };

  useEffect(load, []);

  const onSubmit = (values) => {
    usersService
      .updateProfile(values)
      .then(() => {
        toast.success('Profile updated.');
        dispatch(fetchCurrentUser());
        load();
      })
      .catch((err) => toast.error(err?.response?.data?.message || 'Could not update profile.'));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingAvatar(true);
    const formData = new FormData();
    formData.append('avatar', file);
    usersService
      .updateAvatar(formData)
      .then(() => {
        toast.success('Avatar updated.');
        dispatch(fetchCurrentUser());
        load();
      })
      .catch((err) => toast.error(err?.response?.data?.message || 'Could not update avatar.'))
      .finally(() => setIsUploadingAvatar(false));
  };

  if (status === 'loading') {
    return (
      <div className="space-y-4">
        <div className="skeleton h-40 w-full rounded-lg" />
        <div className="skeleton h-64 w-full rounded-lg" />
      </div>
    );
  }

  if (status === 'failed' || !dashboard) {
    return <ErrorState title="Couldn't load your account" onRetry={load} />;
  }

  const { recentOrders = [], totalOrders = 0, wishlistCount = 0, accountInfo } = dashboard;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-surface p-6">
        <h2 className="font-display text-lg text-ink">Personal information</h2>

        <div className="mt-4 flex items-center gap-4">
          <div className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-primary/10">
            {accountInfo?.avatar?.url ? (
              <Image src={accountInfo.avatar.url} alt={accountInfo.name} fill className="object-cover" />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-xl font-medium text-primary">
                {accountInfo?.name?.[0]?.toUpperCase() || 'U'}
              </span>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingAvatar}
              aria-label="Change avatar"
              className="absolute inset-0 flex items-center justify-center bg-ink/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleAvatarChange}
          />
          <div>
            <p className="text-sm font-medium text-ink">{accountInfo?.name}</p>
            <p className="text-xs text-muted">Member since {formatDate(accountInfo?.createdAt)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Full name"
            {...register('name', { required: 'Required', minLength: { value: 2, message: 'Too short' } })}
            error={errors.name?.message}
          />
          <Input label="Phone" {...register('phone')} error={errors.phone?.message} />
          <Input label="Email" value={accountInfo?.email || ''} disabled />
          <div className="flex items-end">
            <Button type="submit" isLoading={isSubmitting} disabled={!isDirty}>
              Save changes
            </Button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/account/orders"
          className="flex items-center gap-4 rounded-lg border border-border bg-surface p-6 transition hover:border-ink/30"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/5">
            <Package className="h-5 w-5 text-ink" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-2xl font-medium text-ink">{totalOrders}</p>
            <p className="text-sm text-muted">Orders placed</p>
          </div>
        </Link>

        <Link
          href="/account/wishlist"
          className="flex items-center gap-4 rounded-lg border border-border bg-surface p-6 transition hover:border-ink/30"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/5">
            <Heart className="h-5 w-5 text-ink" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-2xl font-medium text-ink">{wishlistCount}</p>
            <p className="text-sm text-muted">Items saved</p>
          </div>
        </Link>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg text-ink">Recent orders</h2>
          {recentOrders.length > 0 && (
            <Link href="/account/orders" className="text-sm text-accent hover:underline">
              View all
            </Link>
          )}
        </div>

        {recentOrders.length === 0 ? (
          <p className="mt-3 text-sm text-muted">You haven&apos;t placed any orders yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {recentOrders.map((order) => (
              <li key={order._id}>
                <Link
                  href={`/orders/${order._id}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm first:pt-0 last:pb-0 hover:text-primary"
                >
                  <div>
                    <p className="text-ink">{order.orderNumber}</p>
                    <p className="mt-1 text-xs text-muted">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={STATUS_BADGE[order.status] || 'badge-muted'}>
                      {formatStatusLabel(order.status)}
                    </span>
                    <span className="text-ink">{formatCurrency(order.pricing?.total)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
