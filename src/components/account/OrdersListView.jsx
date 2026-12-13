'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ordersService from '@/services/orders';
import Select from '@/components/ui/Select';
import { EmptyState, ErrorState } from '@/components/ui/States';
import { STATUS_BADGE, formatStatusLabel } from '@/lib/orderStatus';
import { formatCurrency, formatDate } from '@/lib/format';

const PAGE_SIZE = 8;

const STATUS_FILTERS = [
  { value: '', label: 'All orders' },
  { value: 'placed', label: 'Placed' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'out_for_delivery', label: 'Out for delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'returned', label: 'Returned' },
];

export default function OrdersListView() {
  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [status, setStatus] = useState('loading');

  const load = (targetPage, targetStatus) => {
    setStatus('loading');
    ordersService
      .getMyOrders({ page: targetPage, limit: PAGE_SIZE, ...(targetStatus && { status: targetStatus }) })
      .then((res) => {
        setOrders(res.data.data.orders);
        setMeta(res.data.meta);
        setStatus('succeeded');
      })
      .catch(() => setStatus('failed'));
  };

  useEffect(() => {
    setPage(1);
    load(1, statusFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const goToPage = (nextPage) => {
    setPage(nextPage);
    load(nextPage, statusFilter);
  };

  if (status === 'failed') {
    return <ErrorState title="Couldn't load your orders" onRetry={() => load(page, statusFilter)} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg text-ink">Your orders</h2>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full sm:w-56"
        >
          {STATUS_FILTERS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </Select>
      </div>

      {status === 'loading' ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-28 w-full rounded-lg" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          icon="package"
          title="No orders found"
          description={statusFilter ? 'No orders match this filter.' : "You haven't placed any orders yet."}
          actionLabel="Start shopping"
          actionHref="/products"
        />
      ) : (
        <>
          <ul className="space-y-3">
            {orders.map((order) => (
              <li key={order._id}>
                <Link
                  href={`/orders/${order._id}`}
                  className="block rounded-lg border border-border bg-surface p-5 transition hover:border-ink/30 hover:shadow-soft"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-ink">{order.orderNumber}</p>
                      <p className="mt-0.5 text-xs text-muted">Placed on {formatDate(order.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={STATUS_BADGE[order.status] || 'badge-muted'}>
                        {formatStatusLabel(order.status)}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {formatCurrency(order.pricing?.total)}
                      </span>
                    </div>
                  </div>

                  {order.items?.length > 0 && (
                    <div className="mt-4 flex items-center gap-2">
                      {order.items.slice(0, 4).map((item) => (
                        <div
                          key={item._id}
                          className="relative h-12 w-11 shrink-0 overflow-hidden rounded-sm border border-border bg-ink/5"
                        >
                          {item.imageSnapshot && (
                            <Image
                              src={item.imageSnapshot}
                              alt={item.nameSnapshot}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          )}
                        </div>
                      ))}
                      {order.items.length > 4 && (
                        <span className="text-xs text-muted">+{order.items.length - 4} more</span>
                      )}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={!meta.hasPrevPage}
                className="rounded-md border border-border px-3 py-2.5 text-sm text-ink disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm text-muted">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                onClick={() => goToPage(page + 1)}
                disabled={!meta.hasNextPage}
                className="rounded-md border border-border px-3 py-2.5 text-sm text-ink disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
