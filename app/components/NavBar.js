'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/assessment', label: 'Assessment' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function close() {
    setOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={close}>
          <Logo size={28} />
          <span className="font-display text-[12px] font-medium tracking-[0.1em] text-white md:text-[13px]">
            LOGOS NOVA
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={`nav-link text-[13px] ${pathname === link.href ? 'text-white' : 'text-muted hover:text-white'}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary px-4 py-2 text-xs">
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="font-display text-sm">{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-4 border-t border-white/10 bg-navy-2 px-5 py-6 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="text-sm text-muted">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={close} className="text-sm text-gold">
            Contact
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
