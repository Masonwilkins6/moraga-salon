import { Testimonial } from '@/types/content';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="rounded-2xl border border-[var(--border)] bg-white p-6">
      <p className="text-sm leading-relaxed text-[var(--muted)]">“{testimonial.quote}”</p>
      <p className="mt-4 text-sm font-semibold">{testimonial.name}</p>
    </article>
  );
}
