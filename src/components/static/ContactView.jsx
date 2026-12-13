'use client';

import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';

const CONTACT_DETAILS = [
  {
    icon: Mail,
    title: 'Email us',
    label: 'support@meridian.example',
    href: 'mailto:support@meridian.example',
  },
  {
    icon: Phone,
    title: 'Call us',
    label: '+1 (555) 010-2030',
    href: 'tel:+15550102030',
  },
  {
    icon: MapPin,
    title: 'Visit us',
    label: '148 Harbor Street, Portland, OR',
    href: null,
  },
];

const initialForm = { name: '', email: '', message: '' };

export default function ContactView() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent — we'll get back to you within a day or two.");
      setForm(initialForm);
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-light/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-primary-light/10 blur-3xl" />

      <div className="container relative py-14 lg:py-20">
        <div className="max-w-2xl animate-fade-up">
          <span className="badge-accent">
            <MessageCircle className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
            Contact
          </span>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
            We'd love to hear from you.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Questions about an order, a product, or anything else — reach out below and a real
            person on our team will get back to you.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-lg border border-border bg-surface p-6 shadow-soft sm:p-8"
          >
            <div>
              <label htmlFor="name" className="label">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="input"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="input"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="input resize-none"
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full sm:w-auto">
              Send message
            </Button>
          </form>

          <div className="h-fit space-y-4">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-soft">
              <h3 className="text-sm font-medium text-ink">Other ways to reach us</h3>
              <ul className="mt-5 space-y-5">
                {CONTACT_DETAILS.map(({ icon: Icon, title, label, href }) => (
                  <li key={title} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{title}</p>
                      {href ? (
                        <a href={href} className="text-sm text-muted hover:text-ink">
                          {label}
                        </a>
                      ) : (
                        <p className="text-sm text-muted">{label}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3.5 rounded-lg border border-border bg-bg p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <Clock className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">Support hours</p>
                <p className="mt-1 text-sm text-muted">Monday–Friday, 9am–6pm PT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
