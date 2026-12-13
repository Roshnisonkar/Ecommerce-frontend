'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import BlogCard from './BlogCard';
import { EmptyState } from '@/components/ui/States';
import { cx } from '@/lib/format';

const PAGE_SIZE = 6;

export default function BlogListView({ posts, categories }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, search]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={cx(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                activeCategory === category
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-surface text-muted hover:border-primary hover:text-primary'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search articles…"
            className="input h-10 w-full pl-9 text-sm"
          />
        </div>
      </div>

      {visiblePosts.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon="search"
            title="No articles found"
            description="Try a different search term or category."
          />
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="btn-secondary"
              >
                Load more articles
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
