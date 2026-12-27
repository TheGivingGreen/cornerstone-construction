import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { QuoteForm } from '@/components/quote-form';
import { business } from '@/lib/business';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Request a Free Quote',
  description:
    "Request a free quote for roofing, restoration or construction work in Missouri and Illinois. Call or text 314-916-6337, or visit our O'Fallon, MO office.",
  path: '/contact',
});

export default function ContactPage() {
  const { street, city, state, zip } = business.address;
  return (
    <div className="container-page pt-44 pb-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="section-label">Contact us</p>
        <h1 className="text-4xl font-bold md:text-5xl">Request Your Free Quote</h1>
        <p className="mt-4 text-lg text-navy-600">Tell us about the property and what it needs. We will follow up to set up a walk through.</p>
      </div>
      <div className="grid gap-10 lg:grid-cols-3">
        <section className="card lg:col-span-2" aria-label="Quote form">
          <QuoteForm />
        </section>
        <aside className="space-y-6">
          <div className="rounded-xl bg-red-700 p-6 text-white">
            <h2 className="text-xl font-bold">24/7 Emergency Line</h2>
            <p className="mt-1">Storm or water damage? Call or text now.</p>
            <a href={business.phoneHref} className="mt-3 inline-block rounded text-2xl font-bold underline underline-offset-4">{business.phone}</a>
          </div>
          <div className="rounded-xl bg-navy-900 p-6 text-navy-100">
            <h2 className="mb-5 text-xl font-bold text-white">Contact Details</h2>
            <dl className="space-y-5">
              <div className="flex gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-teal-300" aria-hidden />
                <div>
                  <dt className="font-semibold text-white">Phone, call or text</dt>
                  <dd><a href={business.phoneHref} className="underline">{business.phone}</a></dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-1 size-5 shrink-0 text-teal-300" aria-hidden />
                <div className="min-w-0">
                  <dt className="font-semibold text-white">Email</dt>
                  <dd><a href={`mailto:${business.email}`} className="break-all underline">{business.email}</a></dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-teal-300" aria-hidden />
                <div>
                  <dt className="font-semibold text-white">Office</dt>
                  <dd>{street}<br />{city}, {state} {zip}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-1 size-5 shrink-0 text-teal-300" aria-hidden />
                <div>
                  <dt className="font-semibold text-white">Office hours</dt>
                  {business.hours.map(([days, hours]) => (
                    <dd key={days}>{days}: {hours}</dd>
                  ))}
                </div>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
