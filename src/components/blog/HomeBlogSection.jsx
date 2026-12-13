import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchAPI } from '@/lib/serverApi';
import BlogCard from './BlogCard';

export default async function HomeBlogSection() {
  const allFeatured = await fetchAPI('/blogs', { featured: true })
    .then((res) => res.data.blogs)
    .catch(() => []);
  const posts = allFeatured.slice(0, 4);
  if (!posts.length) return null;

  return (
    <section className="border-t border-border bg-surface py-16">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-accent">Our journal</p>
          <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">Latest from our blog</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Discover trends, guides, tips and inspiration to help you make better shopping choices.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/blog" className="btn-secondary">
            View all blogs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
