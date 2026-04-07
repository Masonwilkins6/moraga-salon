import { Badge } from '@/components/Badge';
import { BusinessInfo } from '@/components/BusinessInfo';
import { Container } from '@/components/Container';
import { CTAButton } from '@/components/CTAButton';
import { GalleryGrid } from '@/components/GalleryGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { siteContent } from '@/content/site-content';

export default function HomePage() {
  const featuredServices = siteContent.services.flatMap((category) => category.services).slice(0, 4);

  return (
    <>
      <section className="py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <Badge>San Diego Hair Salon</Badge>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl">{siteContent.hero.headline}</h1>
              <p className="text-lg text-[var(--muted)]">{siteContent.hero.subheadline}</p>
              <div className="flex flex-wrap gap-3">
                <CTAButton href="/contact">{siteContent.ctas.primary}</CTAButton>
                <CTAButton href="/services" variant="secondary">
                  {siteContent.ctas.secondary}
                </CTAButton>
              </div>
            </div>
            <BusinessInfo />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading description="Our most-requested services with transparent starting pricing." eyebrow="Services" title="Featured services" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {featuredServices.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Why Moraga Salon" title="A salon experience built on trust and consistency" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {siteContent.whyChooseUs.map((item) => (
              <li className="rounded-2xl border border-[var(--border)] bg-white p-5 text-sm text-[var(--muted)]" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading description={siteContent.about.story} eyebrow="About" title="Neighborhood roots, elevated craft" />
          <p className="mt-5 max-w-3xl text-[var(--muted)]">{siteContent.about.experience}</p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="What guests are saying" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {siteContent.testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Gallery" title="Recent work" />
          <div className="mt-8">
            <GalleryGrid items={siteContent.gallery.slice(0, 2)} />
          </div>
        </Container>
      </section>
    </>
  );
}
