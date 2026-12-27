'use client';

import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { business } from '@/lib/business';
import { Logo } from './logo';

type Item = { name: string; href: string };

const pages: Item[] = [
  { name: 'Service Areas', href: '/service-areas' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const linkClass = 'rounded font-medium text-white transition-colors hover:text-teal-300 aria-[current=page]:text-teal-300';

export function Header({ services }: { services: Item[] }) {
  const pathname = usePathname().replace(/(.)\/$/, '$1');
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (menuOpen) menuButton.current?.focus();
      if (servicesOpen) servicesButton.current?.focus();
      setMenuOpen(false);
      setServicesOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, servicesOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-navy-900/95 backdrop-blur-sm">
      <div className="bg-teal-400 px-4 py-2 text-navy-950">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 text-center text-xs font-bold sm:text-sm">
          <span>24/7 Emergency Storm &amp; Water Damage:</span>
          <a href={business.phoneHref} className="inline-flex items-center gap-1 rounded underline underline-offset-2">
            <Phone className="size-3.5" aria-hidden />
            {business.phone}
          </a>
        </p>
      </div>

      <nav aria-label="Main" className="container-page">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="shrink-0 rounded" onClick={() => setMenuOpen(false)}>
            <Logo priority className="h-14 w-auto sm:h-16" />
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            <Link href="/" className={linkClass} aria-current={current('/')}>
              Home
            </Link>
            <div
              className="relative"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setServicesOpen(true)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setServicesOpen(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setServicesOpen(false)}
            >
              <button
                ref={servicesButton}
                type="button"
                className={`${linkClass} flex items-center gap-1 py-2`}
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={(e) => {
                  // A mouse has already opened the menu by hovering. Keyboard clicks report detail 0.
                  if (e.detail === 0 || !servicesOpen) setServicesOpen(!servicesOpen);
                }}
              >
                Services <ChevronDown className="size-4" aria-hidden />
              </button>
              <div id="services-menu" hidden={!servicesOpen} className="absolute top-full left-0 pt-1">
                <ul className="w-64 rounded-lg border border-navy-100 bg-white py-2 shadow-xl">
                  {services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        aria-current={current(s.href)}
                        className="block px-4 py-2 text-navy-800 hover:bg-teal-50 aria-[current=page]:font-semibold"
                        onClick={() => setServicesOpen(false)}
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className={linkClass} aria-current={current(p.href)}>
                {p.name}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary px-6! py-3!">
              Get a Quote
            </Link>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="rounded p-2 text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="size-7" aria-hidden /> : <Menu className="size-7" aria-hidden />}
          </button>
        </div>

        <div id="mobile-menu" hidden={!menuOpen} className="max-h-[calc(100dvh-8rem)] overflow-y-auto pb-6 lg:hidden">
          <MobileLink item={{ name: 'Home', href: '/' }} current={current('/')} onClick={() => setMenuOpen(false)} />
          <p className="mt-3 text-sm font-semibold tracking-wider text-teal-300 uppercase">Services</p>
          <div className="pl-4">
            {services.map((s) => (
              <MobileLink key={s.href} item={s} current={current(s.href)} onClick={() => setMenuOpen(false)} />
            ))}
          </div>
          {pages.map((p) => (
            <MobileLink key={p.href} item={p} current={current(p.href)} onClick={() => setMenuOpen(false)} />
          ))}
          <Link href="/contact" className="btn btn-primary mt-4 w-full" onClick={() => setMenuOpen(false)}>
            Get a Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}

function MobileLink({ item, current, onClick }: { item: Item; current?: 'page'; onClick: () => void }) {
  return (
    <Link href={item.href} aria-current={current} className={`${linkClass} block py-2`} onClick={onClick}>
      {item.name}
    </Link>
  );
}
