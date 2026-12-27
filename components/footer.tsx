import { Mail, MapPin, Phone, Siren } from 'lucide-react';
import Link from 'next/link';
import { business } from '@/lib/business';
import { serviceHref, services } from '@/lib/services';
import { Logo } from './logo';

const linkClass = 'rounded transition-colors hover:text-white';

export function Footer() {
  const columns = [services.slice(0, 5), services.slice(5)];
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-page py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="mb-4 h-14 w-auto" />
            <p className="text-sm">
              Licensed general contractor for restoration, build out and maintenance work across the St. Louis region. {business.message}
            </p>
          </div>
          {columns.map((column, i) => (
            <div key={i}>
              <h2 className="mb-4 font-semibold text-teal-300">{i === 0 ? 'Services' : 'More Services'}</h2>
              <ul className="space-y-2 text-sm">
                {column.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} className={linkClass}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-4 font-semibold text-teal-300">Contact Us</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-teal-400" aria-hidden />
                <a href={business.phoneHref} className={linkClass}>{business.phone}</a>
              </li>
              <li className="flex gap-3 font-semibold text-red-300">
                <Siren className="mt-0.5 size-4 shrink-0" aria-hidden />
                <a href={business.phoneHref} className={linkClass}>24/7 Emergency: {business.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-teal-400" aria-hidden />
                <a href={`mailto:${business.email}`} className={`${linkClass} break-all`}>{business.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-400" aria-hidden />
                <address className="not-italic">
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.state} {business.address.zip}
                </address>
              </li>
            </ul>
            <p className="mt-5 flex gap-4 text-sm font-semibold text-teal-300">
              <Link href="/service-areas" className={linkClass}>Service Areas</Link>
              <Link href="/blog" className={linkClass}>Blog</Link>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-navy-800 pt-8 text-center">
          <p className="mx-auto max-w-4xl text-xs leading-relaxed text-navy-300">{business.disclaimer}</p>
          <p className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
            <Link href="/sms-terms" className={linkClass}>SMS Terms &amp; Privacy</Link>
          </p>
          <p className="mt-6 text-sm text-navy-300">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="mt-2 text-sm text-navy-300">Serving St. Louis, Missouri and Illinois regions.</p>
        </div>
      </div>
    </footer>
  );
}
