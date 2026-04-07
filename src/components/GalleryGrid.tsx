import Image from 'next/image';

import { GalleryItem } from '@/types/content';

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white" key={item.src}>
          <Image alt={item.alt} className="h-64 w-full object-cover" height={520} src={item.src} width={720} />
          <figcaption className="px-4 py-3 text-sm text-[var(--muted)]">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
