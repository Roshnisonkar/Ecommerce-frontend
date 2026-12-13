'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';

const FOOTER_LINKS = [
  {
    heading: 'About',
    links: [
      { label: 'Our story', href: '/about' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    heading: 'Customer service',
    links: [
      { label: 'Contact us', href: '/contact' },
      { label: 'Shipping & returns', href: '/shipping' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("You're subscribed. Welcome to Meridian.");
    setEmail('');
  };

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-xl text-ink">Meridian</h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Considered essentials for everyday life — made to be worn in, not worn out.
          </p>
          <form onSubmit={handleSubscribe} className="mt-5 flex max-w-xs gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="input"
            />
            <Button type="submit" variant="primary" className="shrink-0">
              Join
            </Button>
          </form>
          <div className="mt-6 flex gap-3 text-muted">
            <a href="#" aria-label="Instagram" className="hover:text-ink">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-ink">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-ink">
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>

        {FOOTER_LINKS.map((group) => (
          <div key={group.heading}>
            <h3 className="text-sm font-medium text-ink">{group.heading}</h3>
            <ul className="mt-3 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-5">
        <p className="container text-xs text-muted">
          © {new Date().getFullYear()} Meridian. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
