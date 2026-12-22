import { cn } from '@/lib/utils';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'border-line bg-surface flex flex-col items-center rounded-[16px] border border-dashed px-6 py-12 text-center',
        className,
      )}
      {...props}
    >
      {icon && <div className="text-brand-text/70 mb-3 [&_svg]:h-6 [&_svg]:w-6">{icon}</div>}
      <p className="text-ink text-lg font-semibold">{title}</p>
      {description && (
        <p className="text-muted mt-1.5 max-w-sm text-sm leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
