'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import Link from 'next/link';
import './globals.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en" className="bg-bg">
      <body className="bg-bg text-ink min-h-screen antialiased">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-5 py-16">
          <p aria-hidden className="text-brand-text text-6xl font-semibold leading-none">
            !
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Something went wrong
          </h1>
          <p className="text-muted mt-3 max-w-md text-sm leading-relaxed sm:text-base">
            The site could not finish loading. Reloading usually settles it.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={reset}
              className="bg-brand text-ink hover:bg-brand-deep focus-ring inline-flex min-h-11 items-center rounded-[10px] px-5 text-sm font-semibold transition-colors duration-200"
            >
              Try again
            </button>
            <Link
              href="/"
              className="border-line text-ink hover:border-brand focus-ring inline-flex min-h-11 items-center rounded-[10px] border px-5 text-sm font-semibold transition-colors duration-200"
            >
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
