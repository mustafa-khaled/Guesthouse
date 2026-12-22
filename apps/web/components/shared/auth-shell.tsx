import { Photo } from '@/components/ui/photo';
import { Container } from '@/components/ui/container';
import { photography } from '@/lib/content';

export interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  image?: string;
  quote?: string;
  quoteBy?: string;
}

export function AuthShell({
  title,
  description,
  children,
  footer,
  image = photography.arrival,
  quote = 'The kind of place that recalibrates you. I slept deeper than I have in months.',
  quoteBy = 'Marcus T. · Horizon Suite',
}: AuthShellProps) {
  return (
    <div className="bg-bg border-line border-b">
      <Container className="py-8 md:py-12">
        <div className="border-line/80 bg-surface grid min-h-[60vh] overflow-hidden rounded-[20px] border shadow-[var(--shadow-soft)] md:grid-cols-12">
          <div className="order-2 flex items-center px-5 py-10 sm:px-8 md:order-1 md:col-span-6 lg:col-span-5 lg:px-10">
            <div className="w-full max-w-sm">
              <h1 className="text-title text-balance">{title}</h1>
              <p className="text-muted mt-2.5 text-pretty text-sm leading-relaxed">{description}</p>
              <div className="mt-7">{children}</div>
              {footer && <div className="border-line mt-7 border-t pt-5">{footer}</div>}
            </div>
          </div>

          <div className="relative order-1 hidden overflow-hidden md:order-2 md:col-span-6 md:block lg:col-span-7">
            <Photo
              src={image}
              alt="Morning light across linen in a Serene Stays suite"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 0vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-[rgb(37_37_37_/_0.38)]" />
            <figure className="absolute inset-x-8 bottom-8 flex gap-3.5">
              <span aria-hidden className="bg-brand w-[3px] shrink-0 rounded-full" />
              <div>
                <blockquote className="text-ink-dark text-pretty text-xl font-medium leading-snug lg:text-2xl">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="text-ink-dark/75 mt-2 text-xs">{quoteBy}</figcaption>
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </div>
  );
}
