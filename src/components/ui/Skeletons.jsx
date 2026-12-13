export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface">
      <div className="skeleton aspect-square w-full" />
      <div className="flex flex-col gap-2 p-4">
        <div className="skeleton h-3.5 w-3/4 rounded-sm" />
        <div className="skeleton h-3.5 w-1/3 rounded-sm" />
        <div className="skeleton mt-2 h-9 w-full rounded-md" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      <div className="skeleton aspect-square w-full rounded-md" />
      <div className="space-y-4">
        <div className="skeleton h-4 w-24 rounded-sm" />
        <div className="skeleton h-8 w-3/4 rounded-sm" />
        <div className="skeleton h-5 w-32 rounded-sm" />
        <div className="skeleton h-10 w-40 rounded-sm" />
        <div className="skeleton h-24 w-full rounded-sm" />
        <div className="skeleton h-12 w-full rounded-md" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ columns = 5 }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="skeleton h-4 w-full rounded-sm" />
        </td>
      ))}
    </tr>
  );
}
