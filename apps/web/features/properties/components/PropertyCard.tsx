import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { Photo } from '@/components/ui/photo';
import type { Property } from '@/types';
import { getId } from '@/lib/utils';

export function PropertyCard({ property }: { property: Property }) {
  const image = property.images?.find((i) => i.isPrimary)?.url || property.images?.[0]?.url;
  const city = property.address?.city;
  const country = property.address?.country;
  const location = [city, country].filter(Boolean).join(', ') || 'Location on request';

  return (
    <Link href={`/properties/${property.slug}`} className="focus-ring group block rounded-[16px]">
      <div className="bg-brand-soft relative aspect-[4/3] overflow-hidden rounded-[16px] shadow-[var(--shadow-soft)]">
        {image ? (
          <Photo
            src={image}
            alt={property.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="ease-soft object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="text-muted flex h-full items-center justify-center px-6 text-center text-base font-medium">
            {property.name}
          </div>
        )}
        {property.starRating ? (
          <span className="bg-raised/92 text-ink absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
            <Star aria-hidden className="fill-brand text-brand h-3 w-3" />
            <span className="tabular">{property.starRating}-star</span>
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="text-ink group-hover:text-brand-text truncate text-base font-semibold leading-snug transition-colors">
            {property.name}
          </h3>
          <p className="text-muted mt-0.5 truncate text-xs">{location}</p>
        </div>
        <ArrowUpRight
          aria-hidden
          className="text-brand-text mt-0.5 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      </div>
    </Link>
  );
}

export function PropertyCardGrid({ properties }: { properties: Property[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={getId(property)} property={property} />
      ))}
    </div>
  );
}
