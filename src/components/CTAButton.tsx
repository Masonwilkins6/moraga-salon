import Link from 'next/link';
import { ReactNode } from 'react';

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function CTAButton({ href, children, variant = 'primary' }: CTAButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)]'
      : 'border border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--accent)]';

  return (
    <Link className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${styles}`} href={href}>
      {children}
    </Link>
  );
}
