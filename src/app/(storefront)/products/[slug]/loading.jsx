import { ProductDetailSkeleton } from '@/components/ui/Skeletons';

export default function Loading() {
  return (
    <div className="container py-10">
      <ProductDetailSkeleton />
    </div>
  );
}
