'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Headphones, Quote, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import categoriesService from '@/services/categories';
import productsService from '@/services/products';
import brandsService from '@/services/brands';
import reviewsService from '@/services/reviews';
import testimonialsService from '@/services/testimonials';
import newsletterService from '@/services/newsletter';
import { extractErrorMessage } from '@/services/api';
import ProductCarousel from './ProductCarousel';
import RatingStars from '@/components/ui/RatingStars';
import { ProductGridSkeleton } from '@/components/ui/Skeletons';
import { ErrorState } from '@/components/ui/States';

const CATEGORY_IMAGES = {
  Men: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&q=80',
  Women: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  Kids: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80',
  Electronics: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=800&q=80',
  'Home & Living': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  Footwear: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
};

const TRUST_ITEMS = [
  { icon: Truck, title: 'Free shipping', desc: 'On all orders over ₹999' },
  { icon: RotateCcw, title: 'Easy returns', desc: '30-day return window' },
  { icon: ShieldCheck, title: 'Secure payment', desc: '100% protected checkout' },
  { icon: Headphones, title: '24/7 support', desc: "We're here to help" },
];

const TrustBar = () => {
  return (
    <section className="border-b border-border bg-surface">
      <div className="container grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
        {TRUST_ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <item.icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const MONOGRAM_STYLES = [
  'bg-ink text-white',
  'bg-primary text-white',
  'bg-accent text-white',
  'bg-primary-dark text-white',
];

const BrandStrip = ({ brands, loading }) => {
  if (!loading && brands.length === 0) return null;

  return (
    <section className="container py-10">
      <div className="mb-8 text-center">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">Shop by brand</h2>
        <p className="mt-1 text-sm text-muted">Trusted names, quality you can count on</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {(loading ? Array.from({ length: 5 }) : brands).map((brand, i) => (
          <Link
            key={brand?._id || i}
            href={brand ? `/products?brand=${brand.slug}` : '#'}
            className="group flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-4 py-8 text-center transition duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-lift"
          >
            {brand ? (
              <>
                {brand.logo?.url ? (
                  <div className="relative h-16 w-16 overflow-hidden rounded-full bg-ink/5">
                    <Image src={brand.logo.url} alt={brand.name} fill className="object-contain p-2" />
                  </div>
                ) : (
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl transition-transform duration-300 group-hover:scale-105 ${MONOGRAM_STYLES[i % MONOGRAM_STYLES.length]}`}
                  >
                    {brand.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-display text-base text-ink">{brand.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{brand.productCount} products</p>
                </div>
              </>
            ) : (
              <>
                <span className="skeleton h-16 w-16 rounded-full" />
                <span className="skeleton h-3 w-16 rounded" />
              </>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};

const Testimonials = ({ reviews, loading }) => {
  if (!loading && reviews.length === 0) return null;

  return (
    <section className="bg-ink/[0.03] py-14">
      <div className="container">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">What our customers say</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(loading ? Array.from({ length: 3 }) : reviews.slice(0, 6)).map((review, i) => (
            <div key={review?._id || i} className="rounded-lg bg-surface p-6 shadow-soft">
              {review ? (
                <>
                  <RatingStars rating={review.rating} showCount={false} size={14} />
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">&quot;{review.comment}&quot;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                      {review.user?.name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">
                        {review.user?.name || 'Verified buyer'}
                      </p>
                      {review.product?.slug && (
                        <Link
                          href={`/products/${review.product.slug}`}
                          className="truncate text-xs text-muted hover:text-ink"
                        >
                          {review.product.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="skeleton h-4 w-24 rounded" />
                  <div className="skeleton h-16 w-full rounded" />
                  <div className="skeleton h-9 w-32 rounded" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CustomerTestimonials = ({ testimonials, loading }) => {
  if (!loading && testimonials.length === 0) return null;

  return (
    <section className="container py-14">
      <div className="mb-8 text-center">
        <h2 className="font-display text-2xl text-ink sm:text-3xl">Loved by our customers</h2>
        <p className="mt-1 text-sm text-muted">Real stories from people who shop with us</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(loading ? Array.from({ length: 3 }) : testimonials.slice(0, 6)).map((testimonial, i) => (
          <div
            key={testimonial?._id || i}
            className="relative rounded-lg border border-border bg-surface p-6"
          >
            {testimonial ? (
              <>
                <Quote className="h-6 w-6 text-primary/30" strokeWidth={1.5} />
                {testimonial.rating && (
                  <RatingStars rating={testimonial.rating} showCount={false} size={14} />
                )}
                <p className="mt-3 text-sm leading-relaxed text-ink/80">&quot;{testimonial.quote}&quot;</p>
                <div className="mt-4 flex items-center gap-3">
                  {testimonial.photo?.url ? (
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.photo.url}
                        alt={testimonial.customerName}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                      {testimonial.customerName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{testimonial.customerName}</p>
                    {testimonial.customerTitle && (
                      <p className="truncate text-xs text-muted">{testimonial.customerTitle}</p>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton h-16 w-full rounded" />
                <div className="skeleton h-9 w-32 rounded" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubmitting(true);
    newsletterService
      .subscribe(trimmed)
      .then((res) => {
        toast.success(res.data.message || 'Subscribed successfully.');
        setEmail('');
      })
      .catch((err) => toast.error(extractErrorMessage(err)))
      .finally(() => setSubmitting(false));
  };

  return (
    <section className="border-t border-border bg-ink py-14">
      <div className="container flex flex-col items-center gap-5 text-center">
        <h2 className="font-display text-2xl text-white sm:text-3xl">Stay in the loop</h2>
        <p className="max-w-md text-sm text-white/70">
          Get first access to new arrivals, seasonal edits, and members-only offers.
        </p>
        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-white/40"
          />
          <button
            type="submit"
            disabled={submitting}
            className="shrink-0 rounded-md bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/90 disabled:opacity-60"
          >
            {submitting ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default function HomeSections() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [brands, setBrands] = useState([]);
  const [topReviews, setTopReviews] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadData = async () => {
    setStatus('loading');
    try {
      const [catsRes, featuredRes, bestRes, newRes, brandsRes, reviewsRes, testimonialsRes] = await Promise.all([
        categoriesService.list(),
        productsService.getFeatured(),
        productsService.getBestSellers(),
        productsService.getNewArrivals(),
        brandsService.list(),
        reviewsService.getTop(),
        testimonialsService.list(),
      ]);
      setCategories(catsRes.data.data.categories);
      setFeatured(featuredRes.data.data.products);
      setBestSellers(bestRes.data.data.products);
      setNewArrivals(newRes.data.data.products);
      setBrands(brandsRes.data.data.brands);
      setTopReviews(reviewsRes.data.data.reviews);
      setTestimonials(testimonialsRes.data.data.testimonials);
      setStatus('succeeded');
    } catch (err) {
      setStatus('failed');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (status === 'failed') {
    return (
      <div className="container">
        <ErrorState onRetry={loadData} />
      </div>
    );
  }

  const loading = status === 'loading';

  return (
    <>
      <TrustBar />

      {/* Categories */}
      <section className="container py-14">
        <div className="relative mb-8 text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">Shop by category</h2>
          <p className="mt-1 text-sm text-muted">Explore our curated collections</p>
          <Link
            href="/products"
            className="mt-2 inline-flex items-center gap-1 text-sm text-ink hover:text-accent sm:absolute sm:right-0 sm:top-1 sm:mt-0"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {(loading ? Array.from({ length: 6 }) : categories).map((cat, i) => (
            <Link
              key={cat?._id || i}
              href={cat ? `/products?category=${cat._id}` : '#'}
              className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-accent-light shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              {cat ? (
                <>
                  <Image
                    src={cat.image?.url || CATEGORY_IMAGES[cat.name] || CATEGORY_IMAGES.Men}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="font-display text-sm font-medium text-white sm:text-base">{cat.name}</p>
                    <span className="mt-1 flex items-center gap-1 text-xs text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Shop now <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </>
              ) : (
                <span className="skeleton absolute inset-0" />
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container py-10">
        <div className="relative mb-8 text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">Featured this week</h2>
          <p className="mt-1 text-sm text-muted">Hand-picked finds you don&apos;t want to miss</p>
          <Link
            href="/products?featured=true"
            className="mt-2 inline-flex items-center gap-1 text-sm text-ink hover:text-accent sm:absolute sm:right-0 sm:top-1 sm:mt-0"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {loading ? <ProductGridSkeleton count={4} /> : <ProductCarousel products={featured.slice(0, 8)} />}
      </section>

      {/* Promo banners */}
      <section className="container grid grid-cols-1 gap-4 py-10 sm:grid-cols-2">
        <div className="relative flex aspect-[16/9] items-end overflow-hidden rounded-lg bg-primary p-6 sm:aspect-[4/3]">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=80"
            alt="New collection preview"
            fill
            className="object-cover opacity-70"
          />
          <div className="relative z-10 text-white">
            <p className="font-display text-xl">New collection</p>
            <Link href="/products?sort=newest" className="mt-1 inline-block text-sm underline underline-offset-4">
              Discover now
            </Link>
          </div>
        </div>
        <div className="relative flex aspect-[16/9] items-end overflow-hidden rounded-lg bg-ink p-6 sm:aspect-[4/3]">
          <Image
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1000&q=80"
            alt="Seasonal sale preview"
            fill
            className="object-cover opacity-60"
          />
          <div className="relative z-10 text-white">
            <p className="font-display text-xl">Seasonal sale — up to 30% off</p>
            <Link href="/products?sort=price_asc" className="mt-1 inline-block text-sm underline underline-offset-4">
              Shop the sale
            </Link>
          </div>
        </div>
      </section>

      <BrandStrip brands={brands} loading={loading} />

      {/* Best sellers carousel */}
      <section className="container py-10">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">Best sellers</h2>
          <p className="mt-1 text-sm text-muted">Customer favorites flying off the shelves</p>
        </div>
        {loading ? <ProductGridSkeleton count={4} /> : <ProductCarousel products={bestSellers} />}
      </section>

      {/* New arrivals grid */}
      <section className="container py-10">
        <div className="relative mb-8 text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">New arrivals</h2>
          <p className="mt-1 text-sm text-muted">Fresh styles just landed</p>
          <Link
            href="/products?sort=newest"
            className="mt-2 inline-flex items-center gap-1 text-sm text-ink hover:text-accent sm:absolute sm:right-0 sm:top-1 sm:mt-0"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {loading ? <ProductGridSkeleton /> : <ProductCarousel products={newArrivals} />}
      </section>

      <Testimonials reviews={topReviews} loading={loading} />

      <CustomerTestimonials testimonials={testimonials} loading={loading} />

      <NewsletterSection />
    </>
  );
}
