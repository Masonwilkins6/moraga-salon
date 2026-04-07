import { Metadata } from 'next';
import Image from 'next/image';

import { Container } from '@/components/Container';
import { PageHero } from '@/components/PageHero';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'About | Moraga Salon',
  description: 'Learn about Moraga Salon, our values, and our personalized approach to hair care in San Diego.'
};

export default function AboutPage() {
  return (
    <>
      <PageHero description="Get to know the salon story and the team behind the chair." title="About Moraga Salon" />
      <Container className="space-y-12 py-12">
        <section className="max-w-3xl space-y-4">
          <p className="text-[var(--muted)]">{siteContent.about.story}</p>
          <p className="text-[var(--muted)]">{siteContent.about.experience}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Our Values</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {siteContent.about.values.map((value) => (
              <li className="rounded-xl border border-[var(--border)] bg-white p-4 text-sm text-[var(--muted)]" key={value}>
                {value}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Meet the Team</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {siteContent.staff.map((member) => (
              <article className="rounded-2xl border border-[var(--border)] bg-white p-4" key={member.name}>
                <Image alt={member.name} className="h-56 w-full rounded-xl object-cover" height={360} src={member.image} width={480} />
                <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-[var(--accent)]">{member.role}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{member.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
