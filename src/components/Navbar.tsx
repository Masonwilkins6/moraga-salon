import Link from 'next/link';

import { Container } from '@/components/Container';
import { MobileMenu } from '@/components/MobileMenu';
import { siteContent } from '@/content/site-content';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between">
        <Link className="text-lg font-semibold" href="/">
          {siteContent.business.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {siteContent.navigation.map((item) => (
            <Link className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
