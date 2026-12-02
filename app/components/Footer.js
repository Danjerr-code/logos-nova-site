import Link from 'next/link';
import Logo from './Logo';
import { cage, sbaProfile, uei } from '../../lib/site';

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/assessment', label: 'Assessment' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="wrap flex flex-col items-center gap-6 py-14 text-center">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo size={24} />
          <span className="font-display text-xs font-medium tracking-[0.1em] text-white">LOGOS NOVA</span>
        </Link>
        <div className="text-sm text-muted">
          <p>Danjerr Presson, Managing Member</p>
          <p>Logos Nova LLC, Austin, Texas</p>
          <p className="mt-3">SBA-certified SDVOSB</p>
          <p>UEI {uei}</p>
          <p>CAGE {cage}</p>
          <p className="mt-3">
            <a className="text-link" href={sbaProfile} target="_blank" rel="noopener noreferrer">
              SBA certification profile
            </a>
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3" aria-label="Footer">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-muted hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        &copy; 2026 Logos Nova LLC. All rights reserved.
      </p>
    </footer>
  );
}
