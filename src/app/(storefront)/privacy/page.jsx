import { Database, Eye, FileText, Share2, ShieldCheck, Cookie } from 'lucide-react';

export const metadata = {
  title: 'Privacy policy — Meridian',
  description: 'How Meridian collects, uses, and protects your personal information.',
};

const SECTIONS = [
  {
    id: 'information-we-collect',
    icon: Database,
    heading: 'Information we collect',
    body: [
      'When you create an account, place an order, or contact us, we collect information such as your name, email address, shipping address, and order history.',
      'We also collect basic usage data — like pages visited and general device information — to help us understand how the site is used and to keep it secure.',
    ],
  },
  {
    id: 'how-we-use-it',
    icon: Eye,
    heading: 'How we use your information',
    body: [
      'We use your information to process orders, provide customer support, and send transactional emails such as order and shipping confirmations.',
      'If you opt in, we may also send marketing emails about new products or offers. You can unsubscribe from these at any time.',
    ],
  },
  {
    id: 'sharing',
    icon: Share2,
    heading: 'Sharing your information',
    body: [
      'We share information with service providers who help us run the business — such as payment processors and shipping carriers — only to the extent needed to provide their service.',
      'We do not sell your personal information to third parties.',
    ],
  },
  {
    id: 'cookies',
    icon: Cookie,
    heading: 'Cookies',
    body: [
      'We use cookies to keep you signed in, remember items in your cart, and understand aggregate site usage. You can disable cookies in your browser, though some features may not work as expected.',
    ],
  },
  {
    id: 'your-choices',
    icon: ShieldCheck,
    heading: 'Your choices',
    body: [
      'You can review and update your account information at any time from your account settings. To request deletion of your account and associated data, contact us and we will process your request.',
    ],
  },
  {
    id: 'contact',
    icon: FileText,
    heading: 'Contact us',
    body: ['Questions about this policy? Reach out via our contact page and we will get back to you.'],
  },
];

export default function PrivacyPage() {
  return (
    <div className="container py-14">
      <p className="text-sm text-accent">Legal</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Privacy policy</h1>
      <p className="mt-4 text-xs text-muted">Last updated September 2026</p>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <nav className="h-fit rounded-lg border border-border bg-surface p-5 lg:sticky lg:top-24">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">On this page</p>
          <ul className="mt-3 space-y-2.5">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm text-muted hover:text-ink">
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-prose space-y-6">
          {SECTIONS.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-24 rounded-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-light">
                  <section.icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-xl text-ink">{section.heading}</h2>
              </div>
              {section.body.map((paragraph, i) => (
                <p key={i} className="mt-3 text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
