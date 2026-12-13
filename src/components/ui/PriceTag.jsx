import { formatCurrency } from '@/lib/format';

export default function PriceTag({ price, compareAtPrice, size = 'md' }) {
  const hasDiscount = compareAtPrice && compareAtPrice > price;
  const priceClass = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base';

  return (
    <div className="flex items-baseline gap-2">
      <span className={`font-semibold text-ink ${priceClass}`}>{formatCurrency(price)}</span>
      {hasDiscount && (
        <span className="text-sm text-muted line-through">{formatCurrency(compareAtPrice)}</span>
      )}
    </div>
  );
}
