import { notFound } from 'next/navigation';
import ProductDetailView from '@/components/product/ProductDetailView';
import { fetchAPI } from '@/lib/serverApi';

export default async function ProductDetailPage({ params }) {
  let product;
  try {
    const res = await fetchAPI(`/products/${params.slug}`);
    product = res.data.product;
  } catch (err) {
    if (err.status === 404) notFound();
    throw err;
  }

  const relatedRes = await fetchAPI(`/products/${params.slug}/related`).catch(() => ({ data: { products: [] } }));

  return <ProductDetailView product={product} related={relatedRes.data.products} />;
}
