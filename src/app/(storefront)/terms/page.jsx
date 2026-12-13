import {
  AlertOctagon,
  Gavel,
  Copyright,
  RefreshCcw,
  RotateCcw,
  ShoppingBag,
  UserCog,
} from 'lucide-react';

export const metadata = {
  title: 'Terms of service — Meridian',
  description: 'The terms that govern your use of the Meridian website and your purchases.',
};

const SECTIONS = [
  {
    id: 'using-our-site',
    icon: Gavel,
    heading: 'Using our site',
    body: [
      'By using this site, you agree to use it only for lawful purposes and in a way that does not infringe on the rights of, or restrict or inhibit the use of, the site by anyone else.',
    ],
  },
  {
    id: 'accounts',
    icon: UserCog,
    heading: 'Accounts',
    body: [
      'You are responsible for maintaining the confidentiality of your account credentials and for all activity that happens under your account. Let us know right away if you suspect any unauthorized use.',
    ],
  },
  {
    id: 'orders-pricing',
    icon: ShoppingBag,
    heading: 'Orders & pricing',
    body: [
      'All orders are subject to acceptance and availability. We make reasonable efforts to display accurate pricing and product information, but errors may occasionally occur — if they do, we will contact you before processing an affected order.',
      'Prices are shown in USD unless otherwise stated and do not include applicable taxes or duties, which are calculated at checkout.',
    ],
  },
  {
    id: 'returns-refunds',
    icon: RotateCcw,
    heading: 'Returns & refunds',
    body: [
      'Returns and refunds are handled according to our shipping & returns policy, which forms part of these terms.',
    ],
  },
  {
    id: 'intellectual-property',
    icon: Copyright,
    heading: 'Intellectual property',
    body: [
      'All content on this site — including text, graphics, logos, and images — is the property of Meridian or its licensors and may not be used without permission.',
    ],
  },
  {
    id: 'liability',
    icon: AlertOctagon,
    heading: 'Limitation of liability',
    body: [
      'Meridian is not liable for any indirect, incidental, or consequential damages arising from your use of the site or products purchased through it, to the extent permitted by law.',
    ],
  },
  {
    id: 'changes',
    icon: RefreshCcw,
    heading: 'Changes to these terms',
    body: [
      'We may update these terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the updated terms.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="container py-14">
      <p className="text-sm text-accent">Legal</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Terms of service</h1>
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
