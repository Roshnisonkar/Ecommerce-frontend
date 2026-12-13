import ProductsView from '@/components/product/ProductsView';
import { fetchAPI } from '@/lib/serverApi';

const PAGE_LIMIT = 12;

const buildQuery = (searchParams) => {
  const query = { page: searchParams.page || '1', limit: PAGE_LIMIT };
  ['search', 'category', 'brand', 'minPrice', 'maxPrice', 'rating', 'sort', 'featured'].forEach((key) => {
    if (searchParams[key]) query[key] = searchParams[key];
  });
  if (searchParams.inStock === 'true') query.inStock = true;
  return query;
};

export default async function ProductsPage({ searchParams }) {
  const [productsRes, categoriesRes, brandsRes] = await Promise.all([
    fetchAPI('/products', buildQuery(searchParams)),
    fetchAPI('/categories'),
    fetchAPI('/brands'),
  ]);

  return (
    <ProductsView
      products={productsRes.data.products}
      meta={productsRes.meta}
      categories={categoriesRes.data.categories}
      brands={brandsRes.data.brands}
    />
  );
}
