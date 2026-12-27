import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page Not Found | Cornerstone Construction', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container-page pt-52 pb-32 text-center">
      <p className="section-label">Error 404</p>
      <h1 className="text-4xl font-bold">We Could Not Find That Page</h1>
      <p className="mt-4 text-lg text-navy-600">It may have moved. One of these should help.</p>
      <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
        <Link href="/" className="btn btn-primary">Go Home</Link>
        <Link href="/#services" className="btn border border-navy-300 hover:bg-navy-50">See Our Services</Link>
        <Link href="/contact" className="btn border border-navy-300 hover:bg-navy-50">Contact Us</Link>
      </div>
    </div>
  );
}
