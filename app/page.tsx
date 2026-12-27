import { ArrowRight, CalendarClock, Check, ClipboardCheck, FileText, Hammer, Handshake, HardHat, MapPin, Search, ShieldCheck, CloudRain } from 'lucide-react';
import Image from '@/components/image';
import Link from 'next/link';
import { DamageAnalyzer } from '@/components/damage-analyzer';
import { BrandPanel, CallButton, CtaSection, EmergencyBanner, PhotoHero, QuoteButton, SectionHeading } from '@/components/sections';
import { TrustBadges } from '@/components/trust-badges';
import { business } from '@/lib/business';
import { flags } from '@/lib/flags';
import { pageMetadata } from '@/lib/metadata';
import { getService, serviceHref, services, type Service } from '@/lib/services';

export const metadata = pageMetadata({
  title: 'General Contractor in St. Louis, MO and Illinois',
  description:
    'Licensed general contractor in Missouri and Illinois for roofing, storm and water damage, build outs and maintenance. One contract, one written warranty.',
  path: '/',
});

const reasons = [
  { icon: Handshake, title: 'One Contract. Every Trade.', text: 'All trades are coordinated in house, so you have one point of contact from the first walk through to the final punch list.' },
  { icon: MapPin, title: 'Licensed in Missouri and Illinois', text: 'A licensed general contractor working in both states, with one written warranty covering every trade on the job.' },
  { icon: CalendarClock, title: 'Preventative Maintenance', text: 'Scheduled maintenance contracts keep occupied properties running, backed by 24/7 emergency response.' },
];

const steps = [
  { icon: Search, title: 'Walk Through', text: 'We meet on site, document conditions and listen to what the property needs.' },
  { icon: FileText, title: 'Scope and Proposal', text: 'You get a clear written scope that owners, lenders and insurance carriers can follow.' },
  { icon: ClipboardCheck, title: 'Contract and Schedule', text: 'One agreement, one point of contact, and dates you can plan around.' },
  { icon: Hammer, title: 'Construction', text: 'Every trade sequenced in house under one crew.' },
  { icon: ShieldCheck, title: 'Punch and Warranty', text: 'A final walk through, a closed punch list and a written warranty in hand.' },
];

const ways = [
  { icon: CloudRain, title: 'Restoration', text: 'Damage documented, scoped and repaired in full.', items: ['Insurance restoration, full scope', 'Storm and hail damage repair', 'Water mitigation and dry out', 'Mold remediation'] },
  { icon: HardHat, title: 'Build Out', text: 'New space, or a better version of the space you have.', items: ['Commercial tenant improvements', 'Renovations and remodels', 'Full new construction', 'Drywall, paint, flooring and millwork'] },
  { icon: CalendarClock, title: 'Maintenance', text: 'Steady upkeep, and a team to call when something cannot wait.', items: ['Preventative maintenance contracts', '24/7 emergency response', 'Occupied building upkeep', 'One call, one team'] },
];

const featured = ['general-contracting', 'site-development'].map((slug) => getService(slug)!);
const financing = getService('financing')!;
const others = services.filter((s) => !featured.includes(s) && s !== financing);

const CardImage = ({ service, sizes }: { service: Service; sizes: string }) =>
  service.image ? (
    <Image src={service.image.src} alt={service.image.alt} fill sizes={sizes} className="object-cover" />
  ) : (
    <BrandPanel />
  );

export default function HomePage() {
  return (
    <>
      <PhotoHero tall image={{ src: '/images/home-hero.jpg', alt: 'Stone and brick home with a shingle roof at dusk' }}>
        <p className="section-label text-teal-300!">Licensed General Contractor • Missouri + Illinois</p>
        <h1 className="text-4xl font-bold text-balance text-white sm:text-5xl md:text-6xl">Built on Trust. Backed by Craft.</h1>
        <p className="mt-6 mb-8 text-lg text-navy-100 sm:text-xl">{business.message}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <QuoteButton>Request a Free Estimate</QuoteButton>
          <CallButton />
        </div>
        <ul className="mt-8 flex flex-col gap-3 text-navy-100 sm:flex-row sm:gap-8">
          {['Licensed in Missouri and Illinois', 'One warranty across all trades'].map((line) => (
            <li key={line} className="flex items-center gap-2">
              <ShieldCheck className="size-5 shrink-0 text-teal-300" aria-hidden />
              {line}
            </li>
          ))}
        </ul>
      </PhotoHero>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading label="Why owners choose Cornerstone" title="One Team Accountable for the Whole Job">
            You should not have to chase separate contractors to find out who is responsible.
          </SectionHeading>
          <ul className="grid gap-6 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card">
                <Icon className="mb-4 size-9 text-teal-600" aria-hidden />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-navy-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-50 py-20">
        <div className="container-page">
          <SectionHeading label="How we work" title="From the First Walk Through to the Final Punch List" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <Icon className="size-8 text-teal-600" aria-hidden />
                  <span className="text-2xl font-bold text-navy-300" aria-hidden>{i + 1}</span>
                </div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm text-navy-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="container-page">
          <SectionHeading label="Scope of work" title="Three Ways We Work. One Team Accountable." />
          <div className="mb-20 grid gap-6 md:grid-cols-3">
            {ways.map(({ icon: Icon, title, text, items }) => (
              <div key={title} className="card">
                <Icon className="mb-4 size-9 text-teal-600" aria-hidden />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-navy-600">{text}</p>
                <ul className="mt-4 space-y-2 text-navy-700">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-teal-600" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <SectionHeading title="Explore Our Services">Every trade below can be part of one contract.</SectionHeading>
          <div className="space-y-6">
            {featured.map((s, i) => (
              <Link key={s.slug} href={serviceHref(s.slug)} className="group grid overflow-hidden rounded-xl bg-navy-900 text-white shadow-sm md:grid-cols-2">
                <div className={`relative min-h-60 md:min-h-80 ${i % 2 ? 'md:order-2' : ''}`}>
                  <CardImage service={s} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <p className="section-label text-teal-300!">Featured service</p>
                  <h3 className="text-2xl font-bold md:text-3xl">{s.title}</h3>
                  <p className="mt-3 text-navy-100">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-300">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
                  <div className="relative h-48 overflow-hidden">
                    <CardImage service={s} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    <span className="absolute bottom-4 left-4 rounded-lg bg-teal-400 p-2.5 text-navy-950">
                      <s.icon className="size-6" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="mt-2 mb-4 text-navy-600">{s.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-2 font-semibold text-teal-700">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
            <li className="sm:col-span-2">
              <Link href={serviceHref('financing')} className="group flex h-full flex-col justify-center rounded-xl bg-navy-900 p-8 text-white shadow-sm">
                <financing.icon className="mb-4 size-9 text-teal-300" aria-hidden />
                <h3 className="text-2xl font-bold">Financing Available</h3>
                <p className="mt-2 mb-4 text-navy-100">{financing.summary} Ask us what is available for yours.</p>
                <span className="inline-flex items-center gap-2 font-semibold text-teal-300">
                  See financing options <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <TrustBadges />
      {flags.damageAnalyzer && <DamageAnalyzer />}
      <EmergencyBanner />
      <CtaSection />
    </>
  );
}
