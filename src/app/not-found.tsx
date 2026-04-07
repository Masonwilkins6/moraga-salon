import Link from 'next/link';

import { Container } from '@/components/Container';

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">Page not found</p>
      <h1 className="mt-4 text-4xl font-semibold">We couldn&apos;t find that page.</h1>
      <p className="mt-4 text-[var(--muted)]">Let&apos;s get you back to Moraga Salon.</p>
      <Link className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white" href="/">
        Return Home
      </Link>
    </Container>
  );
}
