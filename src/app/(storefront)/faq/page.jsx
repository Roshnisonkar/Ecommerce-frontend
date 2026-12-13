import Link from 'next/link';

export const metadata = {
  title: 'FAQ — Meridian',
  description: 'Answers to common questions about orders, sizing, shipping, and returns.',
};

const FAQS = [
  {
    question: 'How do I track my order?',
    answer:
      'Once your order ships, you\'ll get an email with a tracking link. You can also see order status any time from your account under "My account".',
  },
  {
    question: 'What is your return policy?',
    answer:
      'Unworn items in original condition can be returned within 30 days of delivery for a full refund. See our shipping & returns page for the full details.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes — we ship to most countries. Rates and delivery windows vary by region and are shown at checkout before you pay.',
  },
  {
    question: 'How do I find my size?',
    answer:
      'Every product page includes a size guide with measurements. If you are between sizes, we generally recommend sizing up for a relaxed fit.',
  },
  {
    question: 'Can I change or cancel an order after placing it?',
    answer:
      'We start processing orders quickly, so we can only guarantee changes within the first hour. Contact us as soon as possible and we will do what we can.',
  },
  {
    question: 'Do you offer gift cards?',
    answer:
      'Not yet, but it is on our roadmap. Sign up for our newsletter and we will let you know as soon as they are available.',
  },
];

export default function FaqPage() {
  return (
    <div className="container max-w-4xl py-14">
      <p className="text-sm text-accent">Customer service</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Frequently asked questions</h1>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        Can't find what you're looking for?{' '}
        <Link href="/contact" className="text-ink underline underline-offset-2">
          Get in touch
        </Link>{' '}
        and we'll help directly.
      </p>

      <div className="mt-8 divide-y divide-border rounded-md border border-border">
        {FAQS.map((faq) => (
          <details key={faq.question} className="group px-6 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink">
              {faq.question}
              <span className="shrink-0 text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
