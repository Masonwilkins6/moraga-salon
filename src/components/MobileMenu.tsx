'use client';

import Link from 'next/link';
import { useState } from 'react';

import { siteContent } from '@/content/site-content';

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-expanded={open}
        className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm font-medium"
        onClick={() => setOpen((prev) => !prev)}
        type="button"
      >
        Menu
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-16 z-20 border-b border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <nav className="flex flex-col gap-3">
            {siteContent.navigation.map((item) => (
              <Link className="text-sm font-medium" href={item.href} key={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
