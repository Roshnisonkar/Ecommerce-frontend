import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { fetchAPI } from '@/lib/serverApi';
import { formatDate } from '@/lib/format';
import BlogCard from '@/components/blog/BlogCard';

export async function generateMetadata({ params }) {
  const post = await fetchAPI(`/blogs/${params.slug}`)
    .then((res) => res.data.blog)
    .catch(() => null);
  if (!post) return { title: 'Article not found — Meridian' };

  return {
    title: `${post.title} — Meridian Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image.url }],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  let post;
  try {
    const res = await fetchAPI(`/blogs/${params.slug}`);
    post = res.data.blog;
  } catch (err) {
    if (err.status === 404) notFound();
    throw err;
  }

  const relatedPosts = await fetchAPI(`/blogs/${params.slug}/related`, { limit: 3 })
    .then((res) => res.data.blogs)
    .catch(() => []);

  return (
    <article>
      <div className="container pt-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
        </Link>
      </div>

      <header className="container py-8 sm:py-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-primary">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl leading-[1.15] text-ink sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted">
            <span>
              By <span className="font-medium text-ink">{post.author}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(post.publishedAt, { dateStyle: 'long' })}</span>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-lg lg:aspect-[21/9]">
          <Image
            src={post.image.url}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="container py-10 sm:py-14">
        <div className="prose-content mx-auto max-w-prose space-y-5">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-base leading-[1.8] text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-surface py-14">
          <div className="container">
            <h2 className="font-display text-2xl text-ink">Related articles</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <BlogCard key={related._id} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container py-10 text-center">
        <Link href="/blog" className="btn-secondary">
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Link>
      </div>
    </article>
  );
}
