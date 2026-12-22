import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumb, type BreadcrumbItem } from '@/components/ui/breadcrumb';
import { cn } from '@/lib/utils';

export interface PageHeaderProps {
  title: string;
  description?: string;
  folio?: string;
  /** Hierarchy trail for nested screens. Takes precedence over the back link. */
  breadcrumb?: BreadcrumbItem[];
  backHref?: string;
  backLabel?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  folio,
  breadcrumb,
  backHref,
  backLabel = 'Back',
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        'border-line flex flex-col gap-5 border-b pb-6 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        {breadcrumb && breadcrumb.length > 0 ? (
          <Breadcrumb items={breadcrumb} className="mb-4" />
        ) : (
          backHref && (
            <Link
              href={backHref}
              className="focus-ring text-muted hover:text-brand-text mb-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.75} />
              {backLabel}
            </Link>
          )
        )}
        {folio && (
          <p
            aria-hidden
            className="text-brand-text tabular mb-1.5 text-xs font-semibold tracking-wider"
          >
            {folio}
          </p>
        )}
        <h1 className="text-title text-balance">{title}</h1>
        {description && (
          <p className="text-muted mt-2 max-w-2xl text-pretty text-sm leading-relaxed sm:text-[15px]">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
