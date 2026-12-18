import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ArrowIcon, BriefcaseIcon, ClockIcon, CrownIcon, PhoneIcon, PlaneIcon, RingsIcon, SparkIcon } from "@/components/icons";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/sections";
import { JsonLd, breadcrumbSchema, businessId, pageMetadata } from "@/components/seo";
import { fleet, servicePillars, services, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Limo & Chauffeur Services in Washington DC, VA & MD",
  description:
    "Airport limousine service, corporate and executive chauffeurs, weddings, events and hourly car service across the DMV. Reliable, safe and luxurious — book 24/7.",
  path: "/services",
});

const icons: ComponentType<SVGProps<SVGSVGElement>>[] = [PlaneIcon, BriefcaseIcon, CrownIcon, RingsIcon, ClockIcon, SparkIcon];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Capital Black Car services",
            itemListElement: services.slice(0, 5).map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.text,
                url: `${site.url}/services#${s.slug}`,
                provider: { "@id": businessId },
                areaServed: site.areaServed,
              },
            })),
          },
        ]}
      />

      <PageHero
        eyebrow="Capital Black Car · DMV Area"
        title={
          <>
            Our limo service <em className="gold-text font-normal">options</em>
          </>
        }
        intro="Experience reliable, safe, and luxurious limo transportation in the DMV area, perfect for airport transfers, corporate events, or special occasions with our professional chauffeurs."
        image="/images/fleet-lineup.jpg"
        imageAlt="Capital Black Car fleet of Mercedes Sprinter, Cadillac Escalade and Chevy Suburban vehicles parked in Washington, DC"
        crumbs={[{ name: "Services", path: "/services" }]}
      >
        <Link href="/contact" className="btn-gold">
          Reserve a Ride <ArrowIcon className="h-4 w-4" />
        </Link>
        <Link href="/corporate-account-application" className="btn-ghost">
          Corporate Accounts
        </Link>
      </PageHero>

      {/* Pillars */}
      <section aria-label="Our standards" className="border-y border-white/[0.06] bg-coal">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((p) => (
            <div key={p.title} className="border-white/[0.06] px-2 py-10 lg:border-l lg:px-8 lg:first:border-l-0">
              <p className="font-display text-3xl text-gold">{p.title}</p>
              <p className="mt-2 text-sm text-smoke">{p.text}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Featured: airport */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="What we offer" title="Services" />
          <article id="airport-limousine-service" className="mt-16 grid scroll-mt-28 items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/escalade-private-jet.jpg"
                alt="Two black Cadillac Escalades waiting beside a private jet for an airport limousine pickup"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="eyebrow">Featured</p>
              <h3 className="heading-lg mt-5 text-ivory">Airport Limousine Service</h3>
              <p className="mt-5 text-lg leading-relaxed text-smoke">
                Safe and reliable airport limousine services for timely arrivals and departures.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-gold">
                  Book Airport Ride <ArrowIcon className="h-4 w-4" />
                </Link>
                <a href={site.phones.mobile.href} className="btn-ghost">
                  <PhoneIcon className="h-4 w-4" /> +1 571-599-9040
                </a>
              </div>
            </div>
          </article>
        </Container>
      </section>

      {/* All services */}
      <section className="bg-coal py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Every occasion"
            title="Airport, Corporate & Executive Car Service Across the DMV"
            intro="Premium transportation tailored to every occasion."
          />
          <div className="mt-16 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {services.map((s, i) => {
              const I = icons[i];
              return (
                <article key={s.slug} id={s.slug} className="grid scroll-mt-28 gap-6 py-10 md:grid-cols-12 md:items-center">
                  <div className="flex items-center gap-5 md:col-span-5">
                    <span className="font-display text-sm text-smoke/60">0{i + 1}</span>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">
                      <I className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-2xl text-ivory sm:text-3xl">{s.title}</h3>
                  </div>
                  <p className="text-base leading-relaxed text-smoke md:col-span-5">{s.text}</p>
                  <div className="md:col-span-2 md:text-right">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.22em] text-gold uppercase"
                      aria-label={`Book ${s.title}`}
                    >
                      Book <ArrowIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Fleet + testimonial */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="The fleet" title="Choose your vehicle" />
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {fleet.map((v) => (
                <li key={v} className="flex items-center gap-3 rounded-xl border border-white/[0.07] px-4 py-3.5 text-sm text-ivory/85">
                  <span className="text-gold">✦</span> {v}
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative isolate overflow-hidden rounded-[2rem]">
            <Image
              src="/images/s-class-interior.jpg"
              alt="Mercedes-Benz S-Class rear seat with diamond-quilted leather"
              width={1126}
              height={2000}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-[34rem] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <blockquote className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <p className="font-display text-2xl leading-snug text-ivory italic sm:text-3xl">
                “Absolutely top-notch limo service! Reliable, safe, and truly luxurious. The VIP treatment made my
                special event unforgettable.”
              </p>
            </blockquote>
          </figure>
        </Container>
      </section>

      <CtaBand
        title="Book Airport Ride"
        text="Safe and reliable airport limousine services for timely arrivals and departures."
      />
    </>
  );
}
