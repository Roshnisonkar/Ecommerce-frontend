import { PackageSearch, AlertTriangle, Heart, ShoppingBag, SearchX } from 'lucide-react';
import Button from './Button';

const ICONS = {
  cart: ShoppingBag,
  wishlist: Heart,
  search: SearchX,
  package: PackageSearch,
};

export function EmptyState({ icon = 'package', title, description, actionLabel, onAction, actionHref }) {
  const Icon = ICONS[icon] || PackageSearch;
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/5">
        <Icon className="h-6 w-6 text-muted" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      {description && <p className="max-w-sm text-sm text-muted">{description}</p>}
      {actionLabel && (
        <Button
          as={actionHref ? 'a' : 'button'}
          href={actionHref}
          onClick={onAction}
          variant="primary"
          className="mt-2"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', description = "We couldn't load this data.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-error/10">
        <AlertTriangle className="h-6 w-6 text-error" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="max-w-sm text-sm text-muted">{description}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      )}
    </div>
  );
}
