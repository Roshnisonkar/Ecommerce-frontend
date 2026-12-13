'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, Check, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import usersService from '@/services/users';
import { EmptyState, ErrorState } from '@/components/ui/States';
import { formatDateTime, cx } from '@/lib/format';

export default function NotificationsView() {
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = () => {
    setStatus('loading');
    usersService
      .listNotifications({ limit: 30 })
      .then((res) => {
        setNotifications(res.data.data.notifications);
        setStatus('succeeded');
      })
      .catch(() => setStatus('failed'));
  };

  useEffect(load, []);

  const handleMarkRead = (id) => {
    usersService
      .markNotificationRead(id)
      .then(() => setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))))
      .catch(() => toast.error('Could not update notification.'));
  };

  const handleMarkAllRead = () => {
    usersService
      .markAllNotificationsRead()
      .then(() => {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        toast.success('All notifications marked as read.');
      })
      .catch(() => toast.error('Could not update notifications.'));
  };

  const handleDelete = (id) => {
    usersService
      .deleteNotification(id)
      .then(() => setNotifications((prev) => prev.filter((n) => n._id !== id)))
      .catch(() => toast.error('Could not delete notification.'));
  };

  if (status === 'failed') {
    return <ErrorState title="Couldn't load notifications" onRetry={load} />;
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-ink">Notifications</h2>
        {unreadCount > 0 && (
          <button onClick={handleMarkAllRead} className="text-sm text-accent hover:underline">
            Mark all as read
          </button>
        )}
      </div>

      {status === 'loading' ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <EmptyState icon="package" title="No notifications" description="You're all caught up." />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {notifications.map((notification) => (
            <li
              key={notification._id}
              className={cx('flex items-start gap-3 p-4', !notification.isRead && 'bg-accent-light/20')}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink/5">
                <Bell className="h-4 w-4 text-ink" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                {notification.link ? (
                  <Link href={notification.link} className="text-sm font-medium text-ink hover:text-primary">
                    {notification.title}
                  </Link>
                ) : (
                  <p className="text-sm font-medium text-ink">{notification.title}</p>
                )}
                <p className="mt-0.5 text-sm text-muted">{notification.message}</p>
                <p className="mt-1 text-xs text-muted">{formatDateTime(notification.createdAt)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {!notification.isRead && (
                  <button
                    onClick={() => handleMarkRead(notification._id)}
                    aria-label="Mark as read"
                    className="rounded-md p-1.5 text-muted hover:bg-ink/5 hover:text-ink"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => handleDelete(notification._id)}
                  aria-label="Delete notification"
                  className="rounded-md p-1.5 text-muted hover:bg-error/10 hover:text-error"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
