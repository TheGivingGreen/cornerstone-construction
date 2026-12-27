import Image from 'next/image';
import { SectionHeading } from './sections';

const badges = [
  { src: '/logos/nrca.png', short: 'NRCA', name: 'National Roofing Contractors Association', width: 400, height: 400 },
  { src: '/logos/iicrc.png', short: 'IICRC', name: 'Institute of Inspection, Cleaning & Restoration', width: 400, height: 400 },
  { src: '/logos/abc.png', short: 'ABC', name: 'Associated Builders & Contractors', width: 385, height: 259 },
];

export function TrustBadges() {
  return (
    <section className="bg-navy-50 py-20">
      <div className="container-page">
        <SectionHeading label="Industry organizations" title="Industry Standards. Field Proven." />
        <ul className="grid gap-6 sm:grid-cols-3">
          {badges.map((b) => (
            <li key={b.short} className="card flex flex-col items-center text-center">
              <Image src={b.src} alt="" width={b.width} height={b.height} sizes="160px" className="mb-4 h-28 w-auto object-contain" />
              <h3 className="font-bold">{b.short}</h3>
              <p className="mt-1 text-sm text-navy-600">{b.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
