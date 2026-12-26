'use client';

import { useEffect, useState } from 'react';
import { ME } from '@/lib/data';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? ' scrolled' : ''}`} data-nav data-stagger="0">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#top">
          {ME.logo}
        </a>

        <nav className="site-nav__links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
              <svg className="nav-link__line" viewBox="0 0 64 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path pathLength={1} d="M2 5.4 C13 2.2 25 6.8 38 4.1 S 55 2.8 62 4.8" />
              </svg>
            </a>
          ))}
        </nav>

        <a className="btn btn--solid site-nav__cta" href="#contact">
          {"Let's talk ↗"}
        </a>
      </div>
    </header>
  );
}
