import { Metadata } from 'next';

import { Container } from '@/components/Container';
import { PageHero } from '@/components/PageHero';
import { ServiceCard } from '@/components/ServiceCard';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Services | Moraga Salon',
  description: 'Explore haircut, styling, color, and treatment services at Moraga Salon in San Diego.'
};

export default function ServicesPage() {
  return (
    <>
      <PageHero description="Browse service categories and editable pricing placeholders." title="Salon Services" />
      <Container className="space-y-10 py-12">
        {siteContent.services.map((category) => (
          <section key={category.title}>
            <h2 className="text-2xl font-semibold">{category.title}</h2>
            <p className="mt-2 text-[var(--muted)]">{category.description}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {category.services.map((service) => (
                <ServiceCard key={service.name} service={service} />
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
