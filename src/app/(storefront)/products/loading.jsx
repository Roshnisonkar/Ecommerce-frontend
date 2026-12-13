import { ProductGridSkeleton } from '@/components/ui/Skeletons';

export default function Loading() {
  return (
    <div className="container py-10">
      <ProductGridSkeleton count={12} />
    </div>
  );
}
