'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, Heart, LogOut, MapPin, Package, User } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '@/hooks/useAuth';
import { logout } from '@/store/slices/authSlice';
import usersService from '@/services/users';
import { cx } from '@/lib/format';

const NAV_ITEMS = [
  { href: '/account', label: 'Profile', icon: User },
  { href: '/account/orders', label: 'Orders', icon: Package },
  { href: '/account/wishlist', label: 'Wishlist', icon: Heart, countKey: 'wishlist' },
  { href: '/account/addresses', label: 'Addresses', icon: MapPin },
  { href: '/account/notifications', label: 'Notifications', icon: Bell, countKey: 'notifications' },
];

export default function AccountSidebar() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const wishlistCount = useSelector((state) => state.wishlist.wishlist.products?.length || 0);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    usersService
      .listNotifications({ limit: 1 })
      .then((res) => setUnreadCount(res.data.data.unreadCount || 0))
      .catch(() => {});
  }, []);

  const counts = { wishlist: wishlistCount, notifications: unreadCount };

  const isActive = (href) => (href === '/account' ? pathname === '/account' : pathname.startsWith(href));

  const handleLogout = () => {
    dispatch(logout()).then(() => {
      toast.success('Logged out.');
      router.push('/login');
    });
  };

  return (
    <aside className="h-fit rounded-lg border border-border bg-surface lg:sticky lg:top-24">
      <div className="flex items-center gap-3 border-b border-border p-5">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-base font-medium text-primary">
          {user?.avatar?.url ? (
            <Image src={user.avatar.url} alt={user.name} fill className="object-cover" />
          ) : (
            user?.name?.[0]?.toUpperCase() || 'U'
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">{user?.name}</p>
          <p className="truncate text-xs text-muted">{user?.email}</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible">
        {NAV_ITEMS.map(({ href, label, icon: Icon, countKey }) => (
          <Link
            key={href}
            href={href}
            className={cx(
              'flex shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-md px-3 py-2.5 text-sm transition-colors lg:w-full',
              isActive(href) ? 'bg-accent-light font-medium text-primary' : 'text-ink hover:bg-ink/5'
            )}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              {label}
            </span>
            {countKey && counts[countKey] > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-medium text-white">
                {counts[countKey]}
              </span>
            )}
          </Link>
        ))}

        <button
          onClick={handleLogout}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2.5 text-left text-sm text-error hover:bg-error/5 lg:mt-1 lg:w-full"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.5} />
          Log out
        </button>
      </nav>
    </aside>
  );
}
