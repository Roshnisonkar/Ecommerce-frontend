import Link from 'next/link';
import HeroSlider from '@/components/product/HeroSlider';
import HomeSections from '@/components/product/HomeSections';
import HomeBlogSection from '@/components/blog/HomeBlogSection';

const HERO_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80',
    alt: 'Model wearing a Meridian jacket, photographed in natural light',
  },
  {
    src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80',
    alt: 'Model in a considered, neutral-toned outfit',
  },
  {
    src: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
    alt: 'Close-up of denim and layered casual wear',
  },
  {
    src: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1920&q=80',
    alt: 'A considered, minimal home interior styled with natural materials',
  },
];

export default function HomeView() {
  return (
    <div>
      {/* Hero */}
      <HeroSlider images={HERO_IMAGES} className="min-h-[320px] sm:min-h-[480px] lg:min-h-[360px]">
        <div className="container relative animate-fade-up pb-10 pt-16 sm:pb-14 lg:pb-16">
          <p className="text-sm text-accent-light">Autumn/Winter collection</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Considered pieces for how you actually live.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/80">
            Meridian designs quiet, durable essentials — apparel, footwear, and objects for the
            home — built from honest materials and made to last well beyond a season.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">
              Shop the collection
            </Link>
            <Link
              href="/products?featured=true"
              className="btn-secondary border-white/70 text-white hover:bg-white hover:text-ink"
            >
              Explore featured
            </Link>
          </div>
        </div>
      </HeroSlider>

      {/* Data-driven sections (trust bar, categories, featured, promo, brands, best sellers, new arrivals, testimonials, newsletter) */}
      <HomeSections />

      {/* Editorial blog teaser, placed just before the footer */}
      <HomeBlogSection />
    </div>
  );
}
