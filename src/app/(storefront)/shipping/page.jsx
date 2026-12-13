import Link from 'next/link';
import { AlertTriangle, RotateCcw, Truck } from 'lucide-react';

export const metadata = {
  title: 'Shipping & returns — Meridian',
  description: 'Shipping timelines, costs, and how returns and exchanges work at Meridian.',
};

const SHIPPING_RATES = [
  { region: 'United States', standard: '4–6 business days, free over $75 ($6 flat rate under)', express: '2 business days, $16' },
  { region: 'Canada', standard: '6–9 business days, $12', express: '3–4 business days, $28' },
  { region: 'Rest of world', standard: '8–14 business days, $22', express: 'Not available' },
];

export default function ShippingPage() {
  return (
    <div className="container max-w-4xl py-14">
      <p className="text-sm text-accent">Customer service</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Shipping & returns</h1>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        Orders are packed and shipped from our Portland, OR warehouse within one business day.
        You'll get a tracking link by email the moment your order ships.
      </p>

      <div className="mt-10 rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-light">
            <Truck className="h-4 w-4 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl text-ink">Shipping rates & timelines</h2>
        </div>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-3 font-medium">Region</th>
                <th className="px-4 py-3 font-medium">Standard</th>
                <th className="px-4 py-3 font-medium">Express</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SHIPPING_RATES.map((row) => (
                <tr key={row.region}>
                  <td className="px-4 py-3 text-ink">{row.region}</td>
                  <td className="px-4 py-3 text-muted">{row.standard}</td>
                  <td className="px-4 py-3 text-muted">{row.express}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-light">
            <RotateCcw className="h-4 w-4 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl text-ink">Returns & exchanges</h2>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Not the right fit? You have 30 days from delivery to return unworn items in their original
          condition for a full refund to your original payment method. Exchanges for a different size
          or color ship free — just start a return from your{' '}
          <Link href="/account" className="text-ink underline underline-offset-2">
            account
          </Link>{' '}
          and choose "Exchange" instead of "Refund."
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Sale items and final-sale pieces (marked as such on the product page) can be exchanged but
          are not eligible for a refund. Once your return is received, refunds are processed within
          5–7 business days.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/10">
            <AlertTriangle className="h-4 w-4 text-warning" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl text-ink">Damaged or incorrect items</h2>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          If something arrives damaged or isn't what you ordered,{' '}
          <Link href="/contact" className="text-ink underline underline-offset-2">
            contact us
          </Link>{' '}
          within 7 days of delivery with a photo and your order number, and we'll send a replacement
          or refund right away — no need to return the item first.
        </p>
      </div>
    </div>
  );
}
