import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';

type SectionTone = 'surface' | 'sage' | 'dark';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  tone?: SectionTone;
  divider?: boolean;
  folio?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  aside?: React.ReactNode;
  containerClassName?: string;
}

export function Section({
  id,
  tone = 'surface',
  divider = false,
  folio,
  eyebrow,
  title,
  description,
  aside,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  const hasHeader = Boolean(folio || eyebrow || title || description || aside);
  const isDark = tone === 'dark';

  return (
    <section
      id={id}
      className={cn(
        'py-12 md:py-16 lg:py-20',
        tone === 'surface' && 'bg-bg',
        tone === 'sage' && 'bg-surface',
        isDark && 'bg-surface-dark text-ink-dark',
        divider && (isDark ? 'border-dark-line border-b' : 'border-line border-b'),
        className,
      )}
      {...props}
    >
      <Container className={containerClassName}>
        {hasHeader && (
          <header className={cn('border-t pt-5', isDark ? 'border-dark-line' : 'border-line')}>
            <div className="grid gap-4 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-2">
                {folio && (
                  <p
                    aria-hidden
                    className={cn(
                      'tabular text-3xl font-semibold leading-none md:text-4xl',
                      isDark ? 'text-brand/55' : 'text-line-strong',
                    )}
                  >
                    {folio}
                  </p>
                )}
                {eyebrow && (
                  <p
                    className={cn(
                      'mt-2 text-xs font-semibold tracking-wide',
                      isDark ? 'text-brand' : 'text-brand-text',
                    )}
                  >
                    {eyebrow}
                  </p>
                )}
              </div>

              <div className={cn('md:col-span-6', !folio && !eyebrow && 'md:col-start-1')}>
                {title && (
                  <h2 className={cn('text-title text-balance', isDark && 'text-ink-dark')}>
                    {title}
                  </h2>
                )}
              </div>

              <div className={cn('md:col-span-4 md:pt-1', !folio && !eyebrow && 'md:col-start-8')}>
                {description && (
                  <p
                    className={cn(
                      'text-pretty text-sm leading-relaxed md:text-[15px]',
                      isDark ? 'text-muted-dark' : 'text-muted',
                    )}
                  >
                    {description}
                  </p>
                )}
                {aside}
              </div>
            </div>
          </header>
        )}

        <div className={cn(hasHeader && 'mt-8 md:mt-12')}>{children}</div>
      </Container>
    </section>
  );
}
