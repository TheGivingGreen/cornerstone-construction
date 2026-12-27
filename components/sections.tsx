import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { business } from '@/lib/business';

export function CallButton({ emergency, className = '' }: { emergency?: boolean; className?: string }) {
  return (
    <a href={business.phoneHref} className={`btn ${emergency ? 'btn-emergency' : 'btn-ghost'} ${className}`}>
      <Phone className="size-5 shrink-0" aria-hidden />
      {emergency ? `Emergency: ${business.phone}` : business.phone}
    </a>
  );
}

export function QuoteButton({ children = 'Get a Free Quote' }: { children?: ReactNode }) {
  return (
    <Link href="/contact" className="btn btn-primary">
      {children}
      <ArrowRight className="size-5 shrink-0" aria-hidden />
    </Link>
  );
}

/** Stands in for a photo until Cornerstone supplies one, using the diamonds from the logo. */
export function BrandPanel() {
  return (
    <svg className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 500" aria-hidden>
      <rect width="800" height="500" fill="#163250" />
      <g transform="rotate(45 560 250)">
        <rect x="440" y="130" width="110" height="110" rx="12" fill="#2a7079" />
        <rect x="570" y="130" width="110" height="110" rx="12" fill="#264c54" />
        <rect x="440" y="260" width="110" height="110" rx="12" fill="#264c54" />
        <rect x="570" y="260" width="110" height="110" rx="12" fill="#1a3a5c" stroke="#35a8b0" strokeWidth="3" />
      </g>
    </svg>
  );
}

type Photo = { src: string; alt: string };

export function PhotoHero({ image, children, tall }: { image?: Photo; children: ReactNode; tall?: boolean }) {
  return (
    <section className={`relative flex items-center overflow-hidden bg-navy-950 pt-44 pb-20 sm:pt-52 ${tall ? 'min-h-[min(100svh,56rem)]' : ''}`}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
      ) : (
        <BrandPanel />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/85 to-navy-900/50" />
      <div className="container-page relative">
        <div className="max-w-3xl">{children}</div>
      </div>
    </section>
  );
}

export function SectionHeading({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {label && <p className="section-label">{label}</p>}
      <h2 className="text-3xl font-bold text-balance text-navy-900 md:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-navy-600">{children}</p>}
    </div>
  );
}

export function EmergencyBanner() {
  return (
    <section className="bg-red-700 py-10 text-white">
      <div className="container-page flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-2xl font-bold">Emergency Storm or Water Damage?</h2>
          <p className="mt-1">Our team is available 24/7 to help protect your property.</p>
        </div>
        <a href={business.phoneHref} className="btn bg-white text-red-800 hover:bg-red-50">
          <Phone className="size-5 shrink-0" aria-hidden />
          Call Now: {business.phone}
        </a>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="bg-navy-900 py-20 text-center">
      <div className="container-page">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Ready to Start Your Project?</h2>
        <p className="mx-auto mt-4 mb-8 max-w-2xl text-lg text-navy-100">
          Tell us what the property needs. We will set up a walk through and follow it with a clear written scope. Estimates are free.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <QuoteButton>Get Your Free Quote</QuoteButton>
          <CallButton />
        </div>
      </div>
    </section>
  );
}
