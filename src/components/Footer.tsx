import Link from 'next/link';

import { Container } from '@/components/Container';
import { siteContent } from '@/content/site-content';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-white py-10">
      <Container className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">{siteContent.business.name}</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">{siteContent.business.tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Contact</h4>
          <p className="mt-2 text-sm text-[var(--muted)]">{siteContent.business.address}</p>
          <p className="text-sm text-[var(--muted)]">{siteContent.business.phoneDisplay}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">Social</h4>
          <div className="mt-2 flex gap-4">
            {siteContent.socialLinks.map((link) => (
              <Link className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]" href={link.href} key={link.label} target="_blank">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
