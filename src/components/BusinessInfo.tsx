import Link from 'next/link';

import { siteContent } from '@/content/site-content';
import { HoursList } from '@/components/HoursList';

export function BusinessInfo() {
  const { business, hours } = siteContent;

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
      <h3 className="text-xl font-semibold">Visit Moraga Salon</h3>
      <p className="mt-3 text-sm text-[var(--muted)]">{business.address}</p>
      <p className="text-sm text-[var(--muted)]">{business.phoneDisplay}</p>
      <p className="text-sm text-[var(--muted)]">{business.email}</p>
      <Link className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline" href={business.mapUrl} target="_blank">
        Open in Google Maps
      </Link>
      <div className="mt-6">
        <h4 className="text-sm font-semibold uppercase tracking-wide">Hours</h4>
        <HoursList hours={hours} />
      </div>
      <p className="mt-4 text-xs text-[var(--muted)]">{business.verificationNote}</p>
    </div>
  );
}
