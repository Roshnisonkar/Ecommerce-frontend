import { Star } from 'lucide-react';
import { cx } from '@/lib/format';

export default function RatingStars({ rating = 0, count, size = 14, showCount = true }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            width={size}
            height={size}
            className={cx(
              star <= Math.round(rating) ? 'fill-accent text-accent' : 'fill-transparent text-border'
            )}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-muted">
          {rating > 0 ? rating.toFixed(1) : 'No ratings'}
          {count > 0 && ` (${count})`}
        </span>
      )}
    </div>
  );
}
