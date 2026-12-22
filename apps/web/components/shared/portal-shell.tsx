'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { site } from '@/lib/content';
import { isNavItemActive, type NavItem } from '@/lib/navigation';
import { PortalAccount } from '@/components/shared/portal-account';

export interface PortalShellProps {
  /** Small label above the wordmark, e.g. "Operations" */
  eyebrow: string;
  navLabel: string;
  items: NavItem[];
  children: React.ReactNode;
}

function Wordmark({ eyebrow, dark = false }: { eyebrow: string; dark?: boolean }) {
  return (
    <Link href="/" className="focus-ring group block rounded-md">
      <p
        className={cn(
          'text-[10px] font-semibold uppercase tracking-[0.16em]',
          dark ? 'text-brand' : 'text-brand-text',
        )}
      >
        {eyebrow}
      </p>
      <p
        className={cn(
          'mt-0.5 text-lg font-semibold leading-none tracking-tight transition-colors',
          dark ? 'text-ink-dark group-hover:text-brand' : 'text-ink group-hover:text-brand-text',
        )}
      >
        {site.name}
      </p>
    </Link>
  );
}

function NavList({
  items,
  navLabel,
  onNavigate,
}: {
  items: NavItem[];
  navLabel: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={navLabel} className="flex-1 px-3 py-4">
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = isNavItemActive(pathname, item);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'focus-ring flex min-h-10 items-center rounded-[10px] px-3 text-sm transition-colors duration-150',
                  isActive
                    ? 'bg-brand text-ink font-semibold'
                    : 'text-muted hover:bg-bg hover:text-ink font-medium',
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ShellFooter() {
  return (
    <div className="border-line border-t px-5 py-3.5">
      <Link
        href="/"
        className="focus-ring text-muted hover:text-brand-text inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
      >
        Back to site
        <ArrowUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} />
      </Link>
    </div>
  );
}

export function PortalShell({ eyebrow, navLabel, items, children }: PortalShellProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const nodes = focusables();
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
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
  }, [open]);

  return (
    <div className="bg-bg min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="border-line bg-surface hidden w-60 shrink-0 flex-col border-r lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="border-line border-b px-5 py-4">
          <Wordmark eyebrow={eyebrow} />
        </div>
        <NavList items={items} navLabel={navLabel} />
        <PortalAccount />
        <ShellFooter />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="bg-surface-dark border-dark-line sticky top-0 z-40 flex h-14 items-center justify-between border-b px-4 lg:hidden">
          <Wordmark eyebrow={eyebrow} dark />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring border-ink-dark/35 text-ink-dark hover:border-brand hover:text-brand inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="portal-menu"
          >
            <Menu aria-hidden className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </header>

        <main id="main" className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>

      {open && (
        <div
          id="portal-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={navLabel}
          className="bg-bg animate-sheet-in fixed inset-0 z-[70] flex flex-col lg:hidden"
        >
          <div className="bg-surface-dark border-dark-line flex h-14 items-center justify-between border-b px-4">
            <Wordmark eyebrow={eyebrow} dark />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="focus-ring border-ink-dark/35 text-ink-dark hover:border-brand hover:text-brand inline-flex h-10 w-10 items-center justify-center rounded-full border"
              aria-label="Close menu"
            >
              <X aria-hidden className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
          <NavList items={items} navLabel={navLabel} onNavigate={() => setOpen(false)} />
          <PortalAccount />
          <ShellFooter />
        </div>
      )}
    </div>
  );
}
