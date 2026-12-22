'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BedDouble,
  CalendarDays,
  ChevronDown,
  Coffee,
  Heart,
  MapPin,
  Search,
  Star,
  Users,
  Waves,
  Wifi,
} from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel';
import { Container } from '@/components/ui/container';
import { photography } from '@/lib/content';
import { cn } from '@/lib/utils';
import type { Property } from '@/types';

interface SereneHomeProps {
  initialProperties?: Property[];
}

const heroSlides = [
  {
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2200&q=85',
    titleLine1: 'Explore your place',
    titleLine2: 'to stay',
    caption:
      'We provide a variety of the best lodging accommodations for those who need stillness.',
    note: 'Don’t worry about the quality of the service.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=2200&q=85',
    titleLine1: 'Find a stay',
    titleLine2: 'worth remembering',
    caption: 'Wake up somewhere quiet, in a sanctuary that feels made just for you.',
    note: 'Discover your own unhurried cadence in nature.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=85',
    titleLine1: 'A little further',
    titleLine2: 'from ordinary',
    caption: 'Discover quiet hideaways and open horizons across our curated collection.',
    note: 'Your next chapter of renewal begins here.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=2200&q=85',
    titleLine1: 'Make room',
    titleLine2: 'for the weekend',
    caption: 'From coastal villas to alpine lodges, find a quiet place to slow down.',
    note: 'Thoughtful comforts designed for calm living.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=85',
    titleLine1: 'Go where',
    titleLine2: 'you feel alive',
    caption: 'Explore stays that bring you closer to still waters and wide sky.',
    note: 'The stillness you have been seeking is waiting.',
  },
];

const fallbackSeedStays = [
  {
    name: 'Seaside Resort & Spa',
    place: 'Miami Beach, USA',
    price: '$ 450',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85',
    rating: '4.95',
    slug: 'seaside-resort-spa',
    specA: 'Ocean Suite',
    specB: '55m²',
  },
  {
    name: 'Mountain Lodge Inn',
    place: 'Aspen, USA',
    price: '$ 380',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85',
    rating: '4.92',
    slug: 'mountain-lodge-inn',
    specA: 'Alpine Loft',
    specB: '48m²',
  },
  {
    name: 'Villa Kemah Tinggi',
    place: 'Ubud, Indonesia',
    price: '$ 990',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
    rating: '4.98',
    slug: 'villa-kemah-tinggi',
    specA: '2 bedrooms',
    specB: '214m²',
  },
  {
    name: 'Villa Kuta Premiere',
    place: 'Canggu, Indonesia',
    price: '$ 920',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
    rating: '4.93',
    slug: 'villa-kuta-premiere',
    specA: '3 bedrooms',
    specB: '280m²',
  },
  {
    name: 'Urban Boutique Sanctuary',
    place: 'New York, USA',
    price: '$ 510',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
    rating: '4.89',
    slug: 'urban-boutique-sanctuary',
    specA: 'Penthouse',
    specB: '72m²',
  },
];

const propertyTypes = [
  {
    name: 'Resorts & Spas',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=85',
    query: 'Resort',
  },
  {
    name: 'Private Villas',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85',
    query: 'Villa',
  },
  {
    name: 'Mountain Lodges',
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=700&q=85',
    query: 'Lodge',
  },
  {
    name: 'Boutique Hotels',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85',
    query: 'Hotel',
  },
  {
    name: 'Historic Cottages',
    image:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=85',
    query: 'Cottage',
  },
];

const trendingDestinations = [
  {
    name: 'Miami Beach',
    query: 'Miami Beach',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=85',
    spanClass: 'col-span-2 sm:col-span-1 sm:row-span-2',
  },
  {
    name: 'Aspen Rockies',
    query: 'Aspen',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=85',
    spanClass: 'col-span-1',
  },
  {
    name: 'Bali Sanctuary',
    query: 'Bali',
    image:
      'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=600&q=85',
    spanClass: 'col-span-1',
  },
  {
    name: 'Amalfi Coast',
    query: 'Amalfi',
    image:
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=85',
    spanClass: 'col-span-1',
  },
  {
    name: 'Kyoto Gardens',
    query: 'Kyoto',
    image:
      'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=600&q=85',
    spanClass: 'col-span-1',
  },
];

function UpwardNotchEar({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 32 30"
      className={cn(
        'block h-[30px] w-[32px] shrink-0',
        side === 'left' ? '-mr-px' : '-ml-px -scale-x-100',
      )}
      preserveAspectRatio="none"
    >
      <path d="M 0 30 C 16 30 18 0 32 0 H 32 V 30 Z" fill="var(--bg)" />
    </svg>
  );
}

function CarouselDots({ count, className = '' }: { count: number; className?: string }) {
  const { api } = useCarousel();
  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(count);

  useEffect(() => {
    if (!api) return;

    const sync = () => {
      const snaps = api.scrollSnapList().length;
      setSnapCount(snaps);
      setActiveIndex(Math.round((api.selectedScrollSnap() / Math.max(1, snaps - 1)) * (count - 1)));
    };

    sync();
    api.on('select', sync);
    api.on('reInit', sync);
    return () => {
      api.off('select', sync);
      api.off('reInit', sync);
    };
  }, [api, count]);

  return (
    <div
      className={cn('carousel-bullets', className)}
      role="group"
      aria-label="Choose carousel slide"
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className={cn('carousel-bullet', index === activeIndex && 'is-active')}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === activeIndex ? 'true' : undefined}
          onClick={() =>
            api?.scrollTo(Math.round((index / Math.max(1, count - 1)) * (snapCount - 1)))
          }
        />
      ))}
    </div>
  );
}

export function SereneHome({ initialProperties = [] }: SereneHomeProps) {
  const router = useRouter();
  const [heroIndex, setHeroIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [destination, setDestination] = useState('');
  const [guests, setGuests] = useState(2);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const defaultDates = useMemo(() => {
    const today = new Date();
    const checkInDate = new Date(today);
    checkInDate.setDate(today.getDate() + 1);
    const checkOutDate = new Date(today);
    checkOutDate.setDate(today.getDate() + 4);
    return {
      checkIn: checkInDate.toISOString().slice(0, 10),
      checkOut: checkOutDate.toISOString().slice(0, 10),
    };
  }, []);

  const [checkIn, setCheckIn] = useState(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut);

  const displayStays = useMemo(() => {
    const fromApi = initialProperties.map((prop, idx) => ({
      name: prop.name,
      place:
        [prop.address?.city, prop.address?.country].filter(Boolean).join(', ') ||
        'Sanctuary collection',
      price: `$ ${prop.settings?.taxRate ? 350 + (idx % 4) * 150 : 450}`,
      image:
        prop.images?.find((img) => img.isPrimary)?.url ||
        prop.images?.[0]?.url ||
        photography.suites[idx % photography.suites.length],
      rating: prop.starRating ? prop.starRating.toFixed(2) : '4.95',
      slug: prop.slug,
      specA: prop.amenities?.[0] || 'Signature Suite',
      specB: prop.amenities?.[1] || 'Wi-Fi',
    }));

    if (fromApi.length >= 5) return fromApi;

    const merged = [...fromApi];
    for (const seed of fallbackSeedStays) {
      if (!merged.some((m) => m.slug === seed.slug)) {
        merged.push(seed);
      }
    }
    return merged.slice(0, 8);
  }, [initialProperties]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: String(guests),
      children: '0',
    });
    if (destination.trim()) {
      params.set('q', destination.trim());
    }
    router.push(`/search?${params.toString()}`);
  };

  const activeSlide = heroSlides[heroIndex];

  return (
    <div className="bg-bg text-ink">
      {/* ---------------- Hero Section ---------------- */}
      <section
        className="bg-surface-dark text-ink-dark relative flex min-h-[540px] flex-col justify-between overflow-x-clip bg-cover bg-center transition-[background-image] duration-500 sm:min-h-[580px] lg:h-[min(78svh,680px)] lg:min-h-[600px]"
        style={{
          backgroundImage: `linear-gradient(100deg, rgb(37 37 37 / 0.68), rgb(37 37 37 / 0.36) 55%, rgb(37 37 37 / 0.52)), linear-gradient(0deg, rgb(37 37 37 / 0.45), transparent 45%), url(${activeSlide.image})`,
        }}
      >
        <Container className="flex flex-1 flex-col justify-between gap-8 pb-12 pt-24 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-32">
          <div className="max-w-3xl">
            <h1 className="text-ink-dark hero-rise text-[clamp(2.35rem,5.4vw,4.6rem)] font-medium leading-[1.01] tracking-[-0.038em]">
              <span className="block">{activeSlide.titleLine1}</span>
              <span className="text-ink-dark/88 block">{activeSlide.titleLine2}</span>
            </h1>

            {/* Responsive Floating Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="bg-surface-dark/78 border-ink-dark/15 hero-rise hero-rise-delay-1 mt-7 grid gap-2 rounded-[16px] border p-2.5 shadow-[0_18px_42px_rgb(0_0_0_/_0.26)] backdrop-blur-md sm:grid-cols-2 lg:mt-8 lg:grid-cols-[1.35fr_1.45fr_0.85fr_auto] lg:items-center lg:gap-2 lg:p-3"
            >
              {/* Destination */}
              <label className="bg-surface-dark/65 border-ink-dark/12 focus-within:border-brand flex min-h-11 items-center gap-2.5 rounded-[10px] border px-3.5 transition-colors sm:col-span-2 lg:col-span-1">
                <Search aria-hidden className="text-brand h-4 w-4 shrink-0" strokeWidth={1.9} />
                <input
                  aria-label="Destination or sanctuary name"
                  placeholder="Where are you going?"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  className="text-ink-dark placeholder:text-muted-dark min-w-0 flex-1 bg-transparent text-base outline-none lg:text-sm"
                />
              </label>

              {/* Dates — separate readable fields on mobile */}
              <div className="bg-surface-dark/65 border-ink-dark/12 focus-within:border-brand grid min-h-11 grid-cols-[1fr_auto_1fr] items-center gap-1.5 rounded-[10px] border px-3 transition-colors">
                <label className="flex min-w-0 items-center gap-1.5">
                  <CalendarDays
                    aria-hidden
                    className="text-brand hidden h-4 w-4 shrink-0 sm:block"
                    strokeWidth={1.8}
                  />
                  <input
                    type="date"
                    aria-label="Check-in date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="text-ink-dark min-w-0 flex-1 cursor-pointer bg-transparent text-[13px] outline-none [color-scheme:dark] lg:text-xs"
                  />
                </label>
                <span aria-hidden className="bg-ink-dark/20 h-5 w-px" />
                <label className="flex min-w-0 items-center">
                  <input
                    type="date"
                    aria-label="Check-out date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="text-ink-dark min-w-0 flex-1 cursor-pointer bg-transparent text-[13px] outline-none [color-scheme:dark] lg:text-xs"
                  />
                </label>
              </div>

              {/* Guests */}
              <label className="bg-surface-dark/65 border-ink-dark/12 focus-within:border-brand relative flex min-h-11 items-center gap-2 rounded-[10px] border px-3.5 transition-colors">
                <Users aria-hidden className="text-brand h-4 w-4 shrink-0" strokeWidth={1.8} />
                <select
                  aria-label="Number of guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="text-ink-dark min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-5 text-sm outline-none [color-scheme:dark]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                    <option key={count} value={count} className="bg-surface-dark text-ink-dark">
                      {count} {count === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="text-muted-dark pointer-events-none absolute right-3 h-4 w-4"
                  strokeWidth={1.8}
                />
              </label>

              {/* CTA */}
              <button
                type="submit"
                className="focus-ring bg-brand text-ink hover:bg-brand-deep inline-flex min-h-11 w-full items-center justify-center rounded-[10px] px-6 text-sm font-semibold transition-colors sm:col-span-2 lg:col-span-1 lg:w-auto"
              >
                Search stays
              </button>
            </form>
          </div>

          {/* Bottom-right quote caption — stays in flex flow so it never overlaps on mobile */}
          <div className="hero-rise hero-rise-delay-2 flex max-w-md items-stretch gap-3.5 self-start lg:self-end">
            <span aria-hidden className="bg-brand w-[3px] shrink-0 rounded-full" />
            <div>
              <h2 className="text-ink-dark text-base font-semibold leading-snug sm:text-lg">
                {activeSlide.caption}
              </h2>
              <p className="text-ink-dark/75 mt-1 text-xs leading-relaxed sm:text-[13px]">
                {activeSlide.note}
              </p>
            </div>
          </div>
        </Container>

        {/* Bottom curved #F0EFEF upward notch holding slide dots */}
        <div className="relative z-10 flex justify-center">
          <div className="hero-dots-notch" role="group" aria-label="Choose featured stay slide">
            <UpwardNotchEar side="left" />
            <div className="bg-bg flex h-full items-center gap-1.5 px-4">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  className={cn('carousel-bullet', index === heroIndex && 'is-active')}
                  aria-label={`Show featured stay ${index + 1}`}
                  aria-current={index === heroIndex ? 'true' : undefined}
                  onClick={() => setHeroIndex(index)}
                />
              ))}
            </div>
            <UpwardNotchEar side="right" />
          </div>
        </div>
      </section>

      {/* ---------------- Stays Carousel Section ---------------- */}
      <section className="bg-bg py-12 md:py-16" id="stays">
        <Container>
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.025em]">
              <span className="text-ink">Stays</span>{' '}
              <span className="text-muted font-medium">in our collection</span>
            </h2>
          </div>

          <Carousel opts={{ align: 'start', loop: true }} className="relative">
            <CarouselContent className="-ms-4 py-2">
              {displayStays.map((stay) => {
                const isFav = !!favorites[stay.slug];
                return (
                  <CarouselItem
                    key={stay.slug}
                    className="basis-[84%] ps-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                    <article className="group flex h-full flex-col">
                      <div className="bg-brand-soft relative aspect-[4/4.3] overflow-hidden rounded-[16px] shadow-[var(--shadow-soft)]">
                        <Link
                          href={`/properties/${stay.slug}`}
                          aria-label={`View ${stay.name}`}
                          className="block h-full w-full"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={stay.image}
                            alt={stay.name}
                            className="ease-soft h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </Link>
                        <span className="bg-raised/90 text-ink absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                          <Star aria-hidden className="fill-brand text-brand h-3 w-3" />
                          <span className="tabular">{stay.rating}</span>
                        </span>
                        <button
                          type="button"
                          className={cn(
                            'focus-ring absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full backdrop-blur-sm transition-colors',
                            isFav
                              ? 'bg-raised text-brand-text'
                              : 'bg-surface-dark/35 text-ink-dark hover:bg-raised hover:text-ink',
                          )}
                          aria-label={`Save ${stay.name}`}
                          aria-pressed={isFav}
                          onClick={() => toggleFavorite(stay.slug)}
                        >
                          <Heart
                            aria-hidden
                            className="h-4 w-4"
                            fill={isFav ? 'currentColor' : 'none'}
                            strokeWidth={1.8}
                          />
                        </button>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
                        <div className="min-w-0">
                          <h3 className="text-ink truncate text-[15px] font-semibold leading-snug">
                            <Link
                              href={`/properties/${stay.slug}`}
                              className="focus-ring hover:text-brand-text rounded-sm transition-colors"
                            >
                              {stay.name}
                            </Link>
                          </h3>
                          <p className="text-muted mt-0.5 truncate text-xs">{stay.place}</p>
                          <p className="text-muted mt-2 flex items-center gap-3 text-[11px]">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble aria-hidden className="h-3.5 w-3.5 shrink-0" />
                              {stay.specA}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Wifi aria-hidden className="h-3.5 w-3.5 shrink-0" />
                              {stay.specB}
                            </span>
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-brand-text tabular text-[15px] font-semibold leading-none">
                            {stay.price}
                          </p>
                          <p className="text-muted mt-1 text-[10px]">per night</p>
                        </div>
                      </div>
                    </article>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <div className="mt-6 flex items-center justify-center gap-4">
              <CarouselPrevious
                aria-label="Previous stays"
                className="bg-line-strong text-ink hover:bg-brand hover:text-ink border-transparent"
              />
              <CarouselDots count={Math.min(5, displayStays.length)} />
              <CarouselNext
                aria-label="Next stays"
                className="bg-line-strong text-ink hover:bg-brand hover:text-ink border-transparent"
              />
            </div>
          </Carousel>
        </Container>
      </section>

      {/* ---------------- Benefits Band (#252525) ---------------- */}
      <section className="bg-surface-dark text-ink-dark py-12 md:py-16" id="benefits">
        <Container>
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              {
                icon: MapPin,
                title: 'See it all',
                body: 'From coastal villas to alpine retreats, discover curated rooms designed for calm and natural light.',
              },
              {
                icon: Waves,
                title: 'Compare right here',
                body: 'No need to search anywhere else. Suites, spa rituals, and wellness packages live in one quiet place.',
              },
              {
                icon: Coffee,
                title: 'Get exclusive rates',
                body: 'Reserve directly for flexible cancellation, concierge check-in, and seasonal member privileges.',
              },
            ].map(({ icon: Icon, title, body }) => (
              <article key={title} className="mx-auto max-w-xs text-center">
                <span className="border-brand/40 bg-brand/10 text-brand mx-auto mb-4 grid h-11 w-11 place-items-center rounded-full border">
                  <Icon aria-hidden className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="text-ink-dark text-lg font-semibold">{title}</h3>
                <p className="text-muted-dark mt-2 text-sm leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- Property Types Section ---------------- */}
      <section className="bg-bg py-12 md:py-16" id="property-types">
        <Container>
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-brand-text mb-1.5 text-xs font-semibold tracking-wide">
                Find your kind of getaway
              </p>
              <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.025em]">
                <span className="text-ink">Browse by</span>{' '}
                <span className="text-muted font-medium">property type</span>
              </h2>
              <p className="text-muted mt-2 text-sm leading-relaxed">
                Filter your escape by the architecture and rhythm that suits you — secluded villas,
                full-service resorts, or alpine lodges.
              </p>
            </div>
            <span className="text-line-strong hidden select-none text-2xl font-semibold tracking-wider sm:block">
              EST. 2018
            </span>
          </div>

          <Carousel opts={{ align: 'start', loop: true }}>
            <CarouselContent className="-ms-4 py-1">
              {propertyTypes.map((type) => (
                <CarouselItem
                  key={type.name}
                  className="basis-[72%] ps-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <Link
                    href={`/search?q=${encodeURIComponent(type.query)}`}
                    className="focus-ring group block rounded-[16px]"
                  >
                    <article className="bg-surface border-line/70 overflow-hidden rounded-[16px] border p-2.5 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]">
                      <div className="bg-brand-soft aspect-[4/4.5] overflow-hidden rounded-[12px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={type.image}
                          alt={type.name}
                          className="ease-soft h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </div>
                      <div className="px-1.5 pb-1 pt-3 text-center">
                        <h3 className="text-ink text-[15px] font-semibold">{type.name}</h3>
                        <p className="text-muted mt-0.5 text-xs">Explore collection</p>
                      </div>
                    </article>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-6 flex items-center justify-center gap-4">
              <CarouselPrevious
                aria-label="Previous property types"
                className="bg-line-strong text-ink hover:bg-brand hover:text-ink border-transparent"
              />
              <CarouselDots count={propertyTypes.length} />
              <CarouselNext
                aria-label="Next property types"
                className="bg-line-strong text-ink hover:bg-brand hover:text-ink border-transparent"
              />
            </div>
          </Carousel>
        </Container>
      </section>

      {/* ---------------- Newsletter & Trending Destinations (#252525) ---------------- */}
      <section className="bg-surface-dark text-ink-dark py-12 md:py-16" id="destinations">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-brand mb-2 text-xs font-semibold tracking-wide">
                A little inspiration, now and then
              </p>
              <h2 className="text-ink-dark text-2xl font-semibold tracking-tight sm:text-3xl">
                Stay in the know
              </h2>
              <p className="text-muted-dark mt-3 max-w-md text-sm leading-relaxed">
                Receive seasonal wellness journals, private sanctuary previews, and member-only
                reservation privileges from Serene Stays.
              </p>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (email.includes('@')) setSubscribed(true);
                }}
                className="mt-6 flex flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="bg-surface text-ink placeholder:text-muted border-line focus:border-brand min-h-11 flex-1 rounded-[10px] border px-4 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="focus-ring bg-brand text-ink hover:bg-brand-deep min-h-11 shrink-0 rounded-[10px] px-6 text-sm font-semibold transition-colors"
                >
                  {subscribed ? 'You’re in' : 'Subscribe'}
                </button>
              </form>
              <p className="text-muted-dark/80 mt-2.5 text-xs">
                {subscribed
                  ? 'Thanks for subscribing. Watch your inbox for seasonal notes.'
                  : 'Opt out anytime. We treat your inbox with quiet care.'}
              </p>
            </div>

            <div className="border-dark-line lg:col-span-7 lg:border-l lg:pl-10">
              <p className="text-brand mb-1 text-xs font-semibold tracking-wide">Your next story</p>
              <h2 className="text-ink-dark text-xl font-semibold">Trending destinations</h2>
              <p className="text-muted-dark mb-5 mt-1 text-xs">
                Most sought-after escapes across our collection
              </p>

              <div className="grid auto-rows-[88px] grid-cols-2 gap-2.5 sm:auto-rows-[96px] sm:grid-cols-3">
                {trendingDestinations.map((dest) => (
                  <Link
                    key={dest.name}
                    href={`/search?q=${encodeURIComponent(dest.query)}`}
                    className={cn(
                      'focus-ring border-ink-dark/12 group relative flex items-center justify-center overflow-hidden rounded-[12px] border bg-cover bg-center p-3 text-center transition-transform duration-200 hover:-translate-y-0.5',
                      dest.spanClass,
                    )}
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgb(37 37 37 / 0.58), rgb(37 37 37 / 0.2)), url(${dest.image})`,
                    }}
                  >
                    <span className="text-ink-dark text-sm font-semibold drop-shadow-sm">
                      {dest.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
