'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowDownRight, Menu } from 'lucide-react';
import { AccountMenu } from '@/components/shared/nav/account-menu';
import { BrandMark } from '@/components/shared/nav/brand-mark';
import { MobileSheet } from '@/components/shared/nav/mobile-sheet';
import { NavLink } from '@/components/shared/nav/nav-link';
import { site } from '@/lib/content';
import { guestNav } from '@/lib/navigation';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

function NotchEar({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 38 48"
      className={cn(
        'block h-[48px] w-[38px] shrink-0',
        side === 'left' ? '-mr-px' : '-ml-px -scale-x-100',
      )}
      preserveAspectRatio="none"
    >
      <path d="M 0 0 C 19 0 21 48 38 48 H 38 V 0 Z" fill="var(--bg)" />
    </svg>
  );
}

/**
 * Single unified site header across all guest routes (including `/`).
 * - Desktop (`lg+`): compact 60px rail with the signature curved #F0EFEF center notch.
 * - Home top: transparent overlay on the hero with subtle top scrim; smoothly transitions
 *   to the #252525 rail on scroll.
 * - Inner pages: compact #252525 rail keeping the exact same curved center notch silhouette.
 * - Mobile (`< lg`): sleek 56px bar opening the accessible focus-trapped MobileSheet.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  const closeSheet = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';
  const isOverlay = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          'duration-250 inset-x-0 top-0 z-50 h-14 transition-[background-color,border-color,backdrop-filter] lg:h-[60px]',
          isHome ? 'fixed' : 'sticky',
          isOverlay
            ? 'from-surface-dark/55 via-surface-dark/25 border-b border-transparent bg-gradient-to-b to-transparent'
            : 'bg-surface-dark/96 border-dark-line border-b backdrop-blur-md',
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: Brand wordmark */}
          <Link
            href="/"
            className="focus-ring text-ink-dark group flex shrink-0 items-center gap-2.5 rounded-md py-1 transition-opacity hover:opacity-90"
            aria-label={`${site.name} home`}
          >
            <BrandMark className="text-brand h-6 w-6 shrink-0" />
            <span className="flex items-baseline gap-0.5 leading-none">
              <span className="text-[17px] font-semibold tracking-[-0.03em] sm:text-[18px]">
                {site.name}
              </span>
              <span className="text-brand hidden text-[10px] font-medium tracking-wide sm:inline">
                .stay
              </span>
            </span>
          </Link>

          {/* Center: Signature curved #F0EFEF notch (desktop) */}
          <nav
            aria-label="Main"
            className={cn(
              'pointer-events-auto absolute left-1/2 top-0 hidden h-[48px] -translate-x-1/2 items-stretch lg:flex',
              isOverlay ? 'curved-notch-shadow' : 'curved-notch-shadow-subtle',
            )}
          >
            <NotchEar side="left" />
            <ul className="bg-bg flex h-full items-center gap-6 px-5 xl:gap-8 xl:px-7">
              {guestNav.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} />
                </li>
              ))}
            </ul>
            <NotchEar side="right" />
          </nav>

          {/* Right: Auth + outline pill CTA (desktop) */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            {!isLoading &&
              (user ? (
                <AccountMenu tone="dark" />
              ) : (
                <Link
                  href="/login"
                  className="focus-ring text-ink-dark/90 hover:text-brand rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors"
                >
                  Sign in
                </Link>
              ))}
            <Link
              href="/search"
              className="focus-ring border-ink-dark/55 bg-ink-dark/10 text-ink-dark hover:border-brand hover:bg-brand hover:text-ink inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium backdrop-blur-sm transition-colors duration-200"
            >
              <span>Check availability</span>
              <ArrowDownRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          {/* Mobile / Tablet trigger */}
          <button
            type="button"
            className="focus-ring border-ink-dark/40 bg-surface-dark/35 text-ink-dark hover:border-brand hover:text-brand inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-colors lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      <MobileSheet open={open} onClose={closeSheet} />
    </>
  );
}
