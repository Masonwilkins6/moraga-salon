import { HoursItem } from '@/types/content';

export function HoursList({ hours }: { hours: HoursItem[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {hours.map((item) => (
        <li className="flex items-center justify-between gap-4 border-b border-[var(--border)] py-2" key={item.day}>
          <span className="font-medium">{item.day}</span>
          <span className="text-[var(--muted)]">{item.hours}</span>
        </li>
      ))}
    </ul>
  );
}
