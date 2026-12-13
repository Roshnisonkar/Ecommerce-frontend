import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <div className="container py-20 text-center">
      <h1 className="font-display text-3xl text-ink">Product not found</h1>
      <p className="mt-2 text-sm text-muted">This product may have been removed or is no longer available.</p>
      <Link href="/products" className="btn-primary mt-6 inline-flex">
        Back to shop
      </Link>
    </div>
  );
}
