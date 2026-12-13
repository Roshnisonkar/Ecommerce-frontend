import { fetchAPI } from '@/lib/serverApi';
import BlogListView from '@/components/blog/BlogListView';
import PromoBanner from '@/components/product/PromoBanner';

export const metadata = {
  title: 'Our Blog — Meridian',
  description:
    'Style guides, sustainability notes, care tips, and stories from behind the brand — everything to help you shop and live a little more considered.',
};

export default async function BlogPage() {
  const posts = await fetchAPI('/blogs').then((res) => res.data.blogs).catch(() => []);
  const categories = [...new Set(posts.map((post) => post.category))];

  return (
    <div className="container py-10">
      <PromoBanner
        className="mb-12"
        align="center"
        minHeightClass="min-h-[280px] sm:min-h-[340px]"
      >
        <p className="text-sm font-medium uppercase tracking-wide text-accent-light">Our journal</p>
        <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-[1.1] text-white sm:text-5xl">
          Our Blog
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/80">
          Trends, guides, care tips, and inspiration to help you make better, more considered
          shopping choices.
        </p>
      </PromoBanner>

      <BlogListView posts={posts} categories={categories} />
    </div>
  );
}
