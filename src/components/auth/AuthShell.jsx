import Link from 'next/link';
import { ArrowLeft, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { cx } from '@/lib/format';

const TRUST_POINTS = [
  { icon: Truck, label: 'Free shipping on orders over ₹2,000' },
  { icon: RotateCcw, label: 'Easy 30-day returns' },
  { icon: ShieldCheck, label: 'Secure, encrypted checkout' },
];

export default function AuthShell({ children, maxWidthClass = 'max-w-sm' }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <Link href="/" className="relative font-display text-2xl tracking-tight">
          Meridian
        </Link>

        <div className="relative max-w-sm">
          <p className="font-display text-3xl leading-snug">
            Considered essentials, made to be worn in, not worn out.
          </p>
          <p className="mt-4 text-sm text-white/70">
            Join a community that values quality over quantity, and craftsmanship that lasts.
          </p>
        </div>

        <ul className="relative space-y-3">
          {TRUST_POINTS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                <Icon className="h-4 w-4" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-center bg-bg px-6 py-12 sm:px-12">
        <div className={cx('mx-auto w-full', maxWidthClass)}>
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink lg:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to shop
          </Link>
          <div className="rounded-xl border border-border bg-surface p-8 shadow-soft sm:p-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
