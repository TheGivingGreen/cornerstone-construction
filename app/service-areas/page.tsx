import { MapPin } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { CallButton, CtaSection, PhotoHero, QuoteButton } from '@/components/sections';
import { pageMetadata } from '@/lib/metadata';
import { counties } from '@/lib/service-areas';
import { serviceAreaJsonLd } from '@/lib/structured-data';

export const metadata = pageMetadata({
  title: 'Service Areas in Missouri and Illinois',
  description:
    'Cornerstone serves St. Louis, St. Charles, Jefferson, Franklin, Lincoln and Warren counties in Missouri, and St. Clair, Madison and Monroe in Illinois.',
  path: '/service-areas',
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={serviceAreaJsonLd} />
      <PhotoHero>
        <p className="section-label text-teal-300!">Service areas</p>
        <h1 className="text-4xl font-bold text-white md:text-5xl">Serving the Greater St. Louis Metro</h1>
        <p className="mt-6 mb-8 text-lg text-navy-100">
          From our home base in O&apos;Fallon, Missouri, we work in communities on both sides of the river. Storm repair, a commercial build
          out or routine maintenance, it is all one contract and one crew.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <QuoteButton>Get a Free Estimate</QuoteButton>
          <CallButton />
        </div>
      </PhotoHero>

      {(['MO', 'IL'] as const).map((state) => (
        <section key={state} className="py-16 even:bg-navy-50">
          <div className="container-page">
            <h2 className="mb-8 text-3xl font-bold">{state === 'MO' ? 'Missouri' : 'Illinois'} Service Areas</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {counties
                .filter((c) => c.state === state)
                .map((county) => (
                  <div key={county.name} className="card">
                    <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
                      <MapPin className="size-5 text-teal-600" aria-hidden />
                      {county.name}
                    </h3>
                    <ul className="flex flex-wrap gap-2 text-sm text-navy-700">
                      {county.towns.map((town) => (
                        <li key={town} className="rounded-full bg-teal-50 px-3 py-1">{town}</li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 text-center">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Do Not See Your Town?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
            If you are in or near the greater St. Louis region, there is a good chance we can help. Call us or request a free estimate, and we
            will let you know.
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
