import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Factory,
  Leaf,
  MapPin,
  Package,
  Quote,
  Recycle,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';

export const metadata = {
  title: 'Sustainability — Meridian',
  description: 'How Meridian sources materials, manufactures responsibly, and designs for longevity.',
};

const HIGHLIGHTS = [
  { icon: MapPin, title: 'Traceable', description: 'Mills and tanneries we can name' },
  { icon: Package, title: 'Small batch', description: 'We make close to what we sell' },
  { icon: Wrench, title: 'Built to last', description: 'Reinforced seams, natural fibers' },
  { icon: Recycle, title: 'Circular', description: 'Worn out pieces get a second life' },
];

const COMMITMENTS = [
  {
    icon: MapPin,
    title: 'Traceable materials',
    description:
      'We work with mills and tanneries we can name, and we publish where each material family comes from as we finalize those partnerships.',
  },
  {
    icon: Factory,
    title: 'Lower-impact production',
    description:
      'Small batch runs mean less overproduction and less unsold stock ending up in landfill — we make close to what we expect to sell.',
  },
  {
    icon: Wrench,
    title: 'Designed to last',
    description:
      'Reinforced seams, natural fibers, and classic silhouettes so pieces stay in rotation for years, not one season.',
  },
  {
    icon: Recycle,
    title: 'Take-back program',
    description:
      'Worn out a Meridian piece beyond repair? Send it back and we will responsibly recycle it and give you credit toward your next order.',
  },
];

const PROCESS = [
  { icon: MapPin, title: 'Source', description: 'We choose mills and tanneries first for durability, then negotiate on everything else.' },
  { icon: Factory, title: 'Produce', description: 'Small batch runs sized to real demand, not a forecast, so less ends up unsold.' },
  { icon: Truck, title: 'Ship', description: 'Consolidated shipments and minimal packaging to cut down on transit waste.' },
  { icon: Recycle, title: 'Recover', description: 'A take-back program that mends, resells, or recycles what you no longer wear.' },
];

export default function SustainabilityPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent-light/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 top-1/2 h-64 w-64 rounded-full bg-primary-light/10 blur-3xl" />

        <div className="container relative grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="animate-fade-up">
            <span className="badge-accent">
              <Leaf className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
              Sustainability
            </span>
            <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Fewer things,
              <br />
              <span className="text-accent">made better.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              The most sustainable product is the one you already own and keep using. Our approach
              starts there: design pieces worth keeping, then work backward on materials and
              manufacturing to support that.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Shop the collection
              </Link>
              <Link href="/about" className="btn-secondary">
                Read our story
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-lg border-2 border-accent/25 sm:block lg:-bottom-6 lg:-right-6" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-lift sm:aspect-[16/11]">
              <Image
                src="https://images.unsplash.com/photo-1483118714900-540cf339fd46?w=1200&q=80"
                alt="Natural fiber textiles and raw materials laid out on a wooden table"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-x-4 top-4 flex items-center gap-3 rounded-md bg-surface/95 p-3 shadow-soft backdrop-blur">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                  <Leaf className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">Natural, traceable fibers</p>
                  <p className="text-xs text-muted">Chosen for how they wear, not just how they look</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 overflow-hidden rounded-lg border-4 border-bg shadow-lift sm:block lg:h-28 lg:w-28">
              <Image
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=80"
                alt="Close-up of a reinforced garment seam"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="h-6 w-6 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="text-xs text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <Quote className="h-8 w-8 text-primary/30" strokeWidth={1.5} />
          <p className="mt-3 font-display text-2xl leading-snug text-ink sm:text-3xl">
            &quot;We would rather make close to what we expect to sell than discount our way through
            what's left over.&quot;
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Overproduction is one of the biggest hidden costs in clothing — unsold stock that ends up
            discounted, warehoused, or worse. Small batch runs mean more of what we make actually gets
            worn, and less of it goes to waste before it ever leaves the building.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
              alt="Raw natural fiber materials laid out before cutting"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
              alt="Folded fabric samples in the studio"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container py-14">
          <div className="text-center">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">Our commitments</h2>
            <p className="mt-1 text-sm text-muted">Where we're putting the effort in first</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="group rounded-lg border border-border bg-bg p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent transition-transform duration-300 group-hover:scale-105">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 text-sm font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-14">
        <div className="text-center">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">From material to your door, and back</h2>
          <p className="mt-1 text-sm text-muted">How we try to keep the impact small at every step</p>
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
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-2 py-0.5 text-xs font-medium text-white/80">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
            Still a work in progress
          </span>
          <h2 className="font-display text-2xl text-white sm:text-3xl">We don't have every answer yet</h2>
          <p className="max-w-prose text-sm leading-relaxed text-white/70">
            We would rather be upfront about that than overstate our progress. As we formalize
            certifications and supply chain audits, we will share specifics here — including which
            materials meet which standards, and where we still have work to do.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link href="/about" className="btn bg-white text-ink hover:bg-white/90">
              More about Meridian
            </Link>
            <Link
              href="/contact"
              className="btn border border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Ask us a question <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
