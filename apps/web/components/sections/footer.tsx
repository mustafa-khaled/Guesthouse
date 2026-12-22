'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Globe, Mail } from 'lucide-react';
import { BrandMark } from '@/components/shared/nav/brand-mark';
import { Container } from '@/components/ui/container';
import { site } from '@/lib/content';
import { footerNav } from '@/lib/navigation';

function FooterLink({ href, label }: { href: string; label: string }) {
  const className =
    'focus-ring text-ink-dark/80 hover:text-brand text-[13px] transition-colors duration-200';

  if (href.startsWith('#') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

/**
 * Unified dark #252525 footer shared across all guest routes including `/`.
 */
export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  }

  return (
    <footer className="bg-surface-dark-deep text-ink-dark border-dark-line border-t">
      <Container className="py-12 md:py-14">
        {/* Top bar: Brand + primary CTA */}
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="focus-ring text-ink-dark flex items-center gap-2.5 rounded-md transition-opacity hover:opacity-90"
          >
            <BrandMark className="text-brand h-6 w-6 shrink-0" />
            <span className="flex items-baseline gap-0.5 leading-none">
              <span className="text-xl font-semibold tracking-[-0.03em]">{site.name}</span>
              <span className="text-brand text-[10px] font-medium">.stay</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-muted-dark text-sm">Ready to get started?</span>
            <Link
              href="/search"
              className="focus-ring bg-brand text-ink hover:bg-brand-deep inline-flex min-h-10 items-center justify-center rounded-[8px] px-6 text-sm font-semibold transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>

        <div className="border-dark-line my-9 border-t" />

        {/* Middle grid: Newsletter + navigation columns */}
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-ink-dark max-w-[200px] text-lg font-medium leading-snug">
              Subscribe to our newsletter
            </p>
            <form onSubmit={handleSubscribe} className="mt-5 max-w-[260px]">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="border-dark-line focus-within:border-brand flex items-stretch border-b transition-colors">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="text-ink-dark placeholder:text-muted-dark/75 min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="focus-ring bg-brand text-ink hover:bg-brand-deep grid h-10 w-10 shrink-0 place-items-center rounded-t-[6px] transition-colors"
                >
                  <ChevronRight aria-hidden className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
              {subscribed && (
                <p className="text-brand mt-2 text-xs">
                  Thank you — seasonal notes will arrive in your inbox.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {footerNav.map((column) => (
              <div key={column.title}>
                <h3 className="text-brand font-sans text-xs font-semibold tracking-wide">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.items.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: legal + socials */}
        <div className="border-dark-line text-muted-dark mt-12 flex flex-col gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/terms" className="focus-ring hover:text-brand transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="focus-ring hover:text-brand transition-colors">
              Privacy Policy
            </Link>
            <span>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${site.email}`}
              aria-label="Email concierge"
              className="focus-ring text-ink-dark/80 hover:text-brand transition-colors"
            >
              <Mail aria-hidden className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="focus-ring text-ink-dark/80 hover:text-brand transition-colors"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <Link
              href="/properties"
              aria-label="Explore destinations"
              className="focus-ring text-ink-dark/80 hover:text-brand transition-colors"
            >
              <Globe aria-hidden className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
