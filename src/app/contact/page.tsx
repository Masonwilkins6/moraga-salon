import { Metadata } from 'next';
import Link from 'next/link';

import { BusinessInfo } from '@/components/BusinessInfo';
import { ContactForm } from '@/components/ContactForm';
import { Container } from '@/components/Container';
import { PageHero } from '@/components/PageHero';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Contact | Moraga Salon',
  description: 'Contact Moraga Salon in San Diego to request an appointment or ask a question.'
};

export default function ContactPage() {
  return (
    <>
      <PageHero description="Request an appointment or ask us a question." title="Contact Moraga Salon" />
      <Container className="grid gap-8 py-12 lg:grid-cols-2">
        <ContactForm />
        <div className="space-y-4">
          <BusinessInfo />
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
            <h3 className="text-xl font-semibold">Map & Directions</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{siteContent.business.address}</p>
            <Link className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline" href={siteContent.business.mapUrl} target="_blank">
              Open map in a new tab
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
