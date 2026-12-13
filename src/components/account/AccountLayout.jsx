'use client';

import { usePathname } from 'next/navigation';
import useAuth from '@/hooks/useAuth';
import { EmptyState } from '@/components/ui/States';
import AccountSidebar from './AccountSidebar';

export default function AccountLayout({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();

  if (isLoading) {
    return (
      <div className="container py-10">
        <div className="skeleton h-96 w-full rounded-lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-10">
        <EmptyState
          icon="package"
          title="Log in to view your account"
          description="Sign in to manage your orders, wishlist, addresses, and profile details."
          actionLabel="Log in"
          actionHref={`/login?redirect=${pathname}`}
        />
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="font-display text-3xl text-ink">My account</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <AccountSidebar />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
