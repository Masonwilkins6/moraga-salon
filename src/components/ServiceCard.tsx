import { Service } from '@/types/content';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="rounded-2xl border border-[var(--border)] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{service.name}</h3>
        <p className="text-sm font-semibold text-[var(--accent)]">{service.price}</p>
      </div>
      <p className="mt-2 text-sm text-[var(--muted)]">{service.description}</p>
    </article>
  );
}
