import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Hammer,
  Leaf,
  PencilRuler,
  Quote,
  Recycle,
  Shirt,
  Sparkles,
  Wrench,
} from 'lucide-react';
import RatingStars from '@/components/ui/RatingStars';

export const metadata = {
  title: 'Our story — Meridian',
  description: 'Why Meridian exists and how we design considered essentials meant to last.',
};

const STATS = [
  { label: 'Founded', value: '2019' },
  { label: 'Pieces shipped', value: '120k+' },
  { label: 'Countries reached', value: '24' },
  { label: 'Average rating', value: '4.8/5' },
];

const VALUES = [
  {
    icon: Leaf,
    title: 'Honest materials',
    description: 'We choose fabrics and finishes for how they wear over years, not how they photograph on day one.',
  },
  {
    icon: Sparkles,
    title: 'Fewer, better things',
    description: 'Every piece earns its place in the collection. We would rather ship ten things we believe in than fifty we don’t.',
  },
  {
    icon: Wrench,
    title: 'Made to be repaired',
    description: 'Our pieces are built to be mended and re-worn, not replaced at the first sign of use.',
  },
];

const PROCESS = [
  { icon: PencilRuler, title: 'Design', description: 'Every silhouette starts as a sketch we live with for months before it earns a sample.' },
  { icon: Compass, title: 'Source', description: 'We work with mills and tanneries we can name, chosen for durability first.' },
  { icon: Hammer, title: 'Make', description: 'Small batch runs, reinforced seams, and a final check by hand before anything ships.' },
  { icon: Recycle, title: 'Renew', description: 'Worn a piece out? Our take-back program mends or recycles it and credits your next order.' },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-light/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-primary-light/10 blur-3xl" />

        <div className="container relative grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="animate-fade-up">
            <span className="badge-accent">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
              Our story
            </span>
            <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Considered essentials,
              <br />
              <span className="text-accent">made to be worn in.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Meridian started with a simple frustration: too much of what we owned was designed to be
              replaced. We set out to build a small, well-made collection of clothing, footwear, and
              home goods that gets better with age instead of falling apart.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Shop the collection
              </Link>
              <Link href="/sustainability" className="btn-secondary">
                Our sustainability approach
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
              <RatingStars rating={4.8} showCount={false} size={16} />
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">4.8/5</span> from 12,000+ reviews
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-lg border-2 border-accent/25 sm:block lg:-bottom-6 lg:-right-6" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-lift sm:aspect-[16/11]">
              <Image
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1200&q=80"
                alt="A quiet studio workspace with folded textiles and natural light"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-x-4 top-4 flex items-center gap-3 rounded-md bg-surface/95 p-3 shadow-soft backdrop-blur">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                  <Shirt className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">Built in small batches</p>
                  <p className="text-xs text-muted">Close to what we expect to sell</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 overflow-hidden rounded-lg border-4 border-bg shadow-lift sm:block lg:h-28 lg:w-28">
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80"
                alt="Folded fabric samples in the studio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl text-ink sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
              alt="Detail of a hand-finished garment seam"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
              alt="Raw natural fiber materials laid out before cutting"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <Quote className="h-8 w-8 text-primary/30" strokeWidth={1.5} />
          <p className="mt-3 font-display text-2xl leading-snug text-ink sm:text-3xl">
            &quot;We would rather sell one thing you keep for ten years than ten things you replace in one.&quot;
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            That idea shapes every decision we make — from the mills we choose to the way a hem is
            finished. We're a small team building slowly and on purpose: fewer seasonal drops, more
            time spent on fit and durability, and a collection that stays useful long after the trend
            cycle moves on.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container py-14">
          <div className="text-center">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">What we believe</h2>
            <p className="mt-1 text-sm text-muted">The principles behind every piece we make</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="group rounded-lg border border-border bg-bg p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent transition-transform duration-300 group-hover:scale-105">
                  <value.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 text-sm font-medium text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-14">
        <div className="text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">How a piece comes together</h2>
          <p className="mt-1 text-sm text-muted">From first sketch to your door, and back again</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <step.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <span className="font-display text-sm text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-sm font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-ink py-14">
        <div className="container flex flex-col items-center gap-5 text-center">
          <h2 className="font-display text-2xl text-white sm:text-3xl">Where we're headed</h2>
          <p className="max-w-prose text-sm leading-relaxed text-white/70">
            We don't have every answer yet, and we would rather be upfront about that than overstate
            our progress. As we formalize certifications and supply chain audits, we'll share
            specifics on our sustainability page — including what's working and where we still have
            work to do.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link href="/sustainability" className="btn bg-white text-ink hover:bg-white/90">
              Read our sustainability approach
            </Link>
            <Link
              href="/contact"
              className="btn border border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
