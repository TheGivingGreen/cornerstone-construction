import { CircleCheck } from 'lucide-react';
import { notFound } from 'next/navigation';
import { DamageAnalyzer } from '@/components/damage-analyzer';
import { JsonLd } from '@/components/json-ld';
import { CallButton, CtaSection, EmergencyBanner, PhotoHero, QuoteButton, SectionHeading } from '@/components/sections';
import { flags } from '@/lib/flags';
import { pageMetadata } from '@/lib/metadata';
import { getService, serviceHref, services } from '@/lib/services';
import { serviceJsonLd } from '@/lib/structured-data';

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

type Props = PageProps<'/services/[slug]'>;

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: serviceHref(service.slug) });
}

const columns: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' };

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PhotoHero image={service.image}>
        <div className="mb-4 flex items-center gap-3">
          <span className="rounded-lg bg-teal-400 p-2.5 text-navy-950">
            <Icon className="size-6" aria-hidden />
          </span>
          <p className="section-label mb-0! text-teal-300!">{service.label}</p>
        </div>
        <h1 className="text-4xl font-bold text-balance text-white md:text-5xl">{service.title}</h1>
        <p className="mt-6 mb-8 text-lg text-navy-100 sm:text-xl">{service.description}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <QuoteButton />
          <CallButton emergency={service.emergency} />
        </div>
      </PhotoHero>

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">What We Offer</h2>
            <ul className="space-y-4 text-lg text-navy-700">
              {service.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <CircleCheck className="mt-0.5 size-6 shrink-0 text-teal-600" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-fit rounded-xl bg-navy-50 p-8">
            <h2 className="mb-4 text-2xl font-bold">Why Choose Cornerstone</h2>
            <p className="text-navy-700">{service.why}</p>
            <p className="mt-4 text-navy-700">
              Cornerstone is a licensed general contractor in Missouri and Illinois, with one written warranty across all trades.
            </p>
          </div>
        </div>
      </section>

      {service.details.map((detail) => {
        const List = detail.numbered ? 'ol' : 'ul';
        return (
          <section key={detail.title} className="bg-navy-50 py-20 even:bg-white">
            <div className="container-page">
              <SectionHeading title={detail.title}>{detail.intro}</SectionHeading>
              {detail.cards.length > 0 && (
                <List className={`grid gap-6 ${columns[detail.cards.length] ?? 'sm:grid-cols-2 lg:grid-cols-4'}`}>
                  {detail.cards.map((card, i) => (
                    <li key={card.title} className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
                      {detail.numbered && (
                        <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-teal-400 font-bold text-navy-950" aria-hidden>
                          {i + 1}
                        </span>
                      )}
                      <h3 className="text-lg font-bold">{card.title}</h3>
                      {card.text && <p className="mt-2 text-navy-600">{card.text}</p>}
                      {card.items && (
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-navy-600">
                          {card.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </List>
              )}
            </div>
          </section>
        );
      })}

      {service.emergency && <EmergencyBanner />}
      {service.analyzer && flags.damageAnalyzer && <DamageAnalyzer />}
      <CtaSection />
    </>
  );
}
