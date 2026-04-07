import { Container } from '@/components/Container';

type PageHeroProps = {
  title: string;
  description: string;
};

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="border-b border-[var(--border)] bg-white/70 py-16">
      <Container>
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="text-lg text-[var(--muted)]">{description}</p>
        </div>
      </Container>
    </section>
  );
}
