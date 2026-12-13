import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/format';

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink/5">
        <Image
          src={post.image?.url}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-primary shadow-soft">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg leading-snug text-ink line-clamp-2 transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted line-clamp-2">{post.excerpt}</p>

        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted">
          <span>
            By <span className="font-medium text-ink">{post.author}</span>
          </span>
          <span>{formatDate(post.publishedAt)}</span>
        </div>

        <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
          Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
