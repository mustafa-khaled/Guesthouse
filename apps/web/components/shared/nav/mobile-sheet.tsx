'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { BrandMark } from '@/components/shared/nav/brand-mark';
import { Button } from '@/components/ui/button';
import {
  accountNav,
  filterNavForRole,
  guestNav,
  isNavItemActive,
  workspaceNav,
} from '@/lib/navigation';
import { site } from '@/lib/content';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

export interface MobileSheetProps {
  open: boolean;
  onClose: () => void;
}

function SheetSection({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="border-line mt-6 border-t pt-5">
      {title && <p className="text-muted mb-2 text-xs font-medium">{title}</p>}
      {children}
    </div>
  );
}

export function MobileSheet({ open, onClose }: MobileSheetProps) {
  const pathname = usePathname();
  const { user, logout, isLoading, hasRole } = useAuth();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = focusables();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const raf = requestAnimationFrame(() => focusables()[0]?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(raf);
    };
  }, [open, onClose]);

  if (!open) return null;

  const workspaceItems = filterNavForRole(workspaceNav, hasRole);

  return (
    <div
      id="mobile-nav"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="bg-bg animate-sheet-in fixed inset-0 z-[70] flex flex-col lg:hidden"
    >
      <div className="bg-surface-dark border-dark-line flex h-14 items-center justify-between border-b px-4 sm:px-6">
        <Link href="/" className="text-ink-dark flex items-center gap-2.5" onClick={onClose}>
          <BrandMark className="text-brand h-6 w-6 shrink-0" />
          <span className="text-base font-semibold tracking-tight">{site.name}</span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="focus-ring border-ink-dark/30 text-ink-dark hover:border-brand hover:text-brand inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
          aria-label="Close menu"
        >
          <X aria-hidden className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <ul className="divide-line divide-y">
          {guestNav.map((item) => {
            const isActive = isNavItemActive(pathname, item);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'focus-ring flex min-h-14 items-center justify-between gap-4 py-3 text-xl font-semibold tracking-tight transition-colors',
                    isActive ? 'text-brand-text' : 'text-ink hover:text-brand-text',
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && <span aria-hidden className="bg-brand h-2 w-2 rounded-full" />}
                </Link>
              </li>
            );
          })}
        </ul>

        {!isLoading && user && (
          <SheetSection title="Your stay">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
              {accountNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isNavItemActive(pathname, item) ? 'page' : undefined}
                    className={cn(
                      'focus-ring flex min-h-11 items-center rounded-[8px] px-2 text-sm transition-colors',
                      isNavItemActive(pathname, item)
                        ? 'bg-brand-soft text-ink font-medium'
                        : 'text-muted hover:text-ink',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetSection>
        )}

        {!isLoading && workspaceItems.length > 0 && (
          <SheetSection title="Workspace">
            <ul className="space-y-1">
              {workspaceItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="focus-ring text-muted hover:text-ink flex min-h-11 items-center text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetSection>
        )}

        <div className="mt-7 space-y-2.5">
          <Button href="/search" className="w-full" onClick={onClose}>
            Check availability
          </Button>
          {!isLoading &&
            (user ? (
              <Button variant="secondary" onClick={() => logout()} className="w-full">
                Sign out
              </Button>
            ) : (
              <Button href="/login" variant="secondary" className="w-full" onClick={onClose}>
                Sign in
              </Button>
            ))}
        </div>
      </nav>

      <div className="border-line text-muted bg-surface border-t px-4 py-4 text-xs sm:px-6">
        <p className="text-ink font-medium">
          {site.phone} · {site.email}
        </p>
        <p className="mt-1">{site.location}</p>
      </div>
    </div>
  );
}
