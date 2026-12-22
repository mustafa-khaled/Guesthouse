'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isNavItemActive, type NavItem } from '@/lib/navigation';
import { cn } from '@/lib/utils';

export interface NavLinkProps {
  item: NavItem;
  onNavigate?: () => void;
  className?: string;
}

/**
 * Compact header link inside the curved #F0EFEF center notch.
 * Marks the active section with ink weight and a subtle camel dot indicator.
 */
export function NavLink({ item, onNavigate, className }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = isNavItemActive(pathname, item);

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'focus-ring relative inline-flex h-10 items-center whitespace-nowrap px-1 text-[13.5px] transition-colors duration-200',
        isActive ? 'text-ink font-semibold' : 'text-muted hover:text-ink font-medium',
        className,
      )}
    >
      <span>{item.label}</span>
      {isActive && (
        <span
          aria-hidden
          className="bg-brand absolute bottom-1.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full"
        />
      )}
    </Link>
  );
}
