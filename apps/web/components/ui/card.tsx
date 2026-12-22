import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva('rounded-[16px] border', {
  variants: {
    tone: {
      paper: 'border-line/80 bg-raised',
      tint: 'border-line/80 bg-surface',
      sage: 'border-line/80 bg-brand-soft',
      plain: 'border-line bg-transparent',
    },
    elevation: {
      none: '',
      soft: 'shadow-[var(--shadow-soft)]',
    },
  },
  defaultVariants: { tone: 'paper', elevation: 'soft' },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  /** Legacy prop kept for older screens. */
  tint?: boolean;
}

export function Card({ className, tone, elevation, tint, ...props }: CardProps) {
  return (
    <div
      className={cn(cardVariants({ tone: tint ? 'tint' : tone, elevation }), className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5 p-5 pb-3', className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-ink text-lg font-semibold leading-snug tracking-tight', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-muted text-sm leading-relaxed', className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-3 p-5 pt-0', className)} {...props} />;
}
