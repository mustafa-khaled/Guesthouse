import { cn } from '@/lib/utils';

export interface StatItem {
  label: string;
  value: string | number;
}

export interface StatGridProps {
  items: StatItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

const widthClasses = {
  2: 'w-1/2',
  3: 'w-1/2 sm:w-1/3',
  4: 'w-1/2 sm:w-1/3 lg:w-1/4',
} as const;

/**
 * Turns an API key into a readable label: `inProgress` → `In progress`.
 */
export function formatStatLabel(key: string) {
  const spaced = key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[-_]/g, ' ')
    .trim()
    .toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/**
 * Rounded surface metric grid shared by the staff and admin dashboards.
 */
export function StatGrid({ items, columns = 4, className }: StatGridProps) {
  if (items.length === 0) return null;

  return (
    <dl
      className={cn(
        'border-line bg-raised flex flex-wrap overflow-hidden rounded-[16px] border shadow-[var(--shadow-soft)]',
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            'border-line/70 border-b border-r px-4 py-4 sm:px-5',
            widthClasses[columns],
          )}
        >
          <dt className="text-muted text-xs font-medium">{item.label}</dt>
          <dd className="text-ink tabular mt-1 text-2xl font-semibold leading-none tracking-tight">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
