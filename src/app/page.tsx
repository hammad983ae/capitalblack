import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowIcon,
  BriefcaseIcon,
  CarIcon,
  ClockIcon,
  CrownIcon,
  PlaneIcon,
  RadarIcon,
  RingsIcon,
  ShieldIcon,
  SignIcon,
  SparkIcon,
  StarIcon,
  TagIcon,
  UserIcon,
} from "@/components/icons";
import { Container, CtaBand, SectionHeading } from "@/components/sections";
import { difference, fleet, highlights, services, site, testimonials } from "@/lib/site";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const highlightIcons: Icon[] = [UserIcon, CarIcon, RadarIcon, ClockIcon];
const serviceIcons: Icon[] = [PlaneIcon, BriefcaseIcon, CrownIcon, RingsIcon, ClockIcon, SparkIcon];
const differenceIcons: Icon[] = [UserIcon, CarIcon, ShieldIcon, RadarIcon, SignIcon];

export default function HomePage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="grain relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:min-h-[100svh] lg:pb-28">
        <Image
          src="/images/fleet-lineup.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(172,157,114,0.20),transparent_55%)]" />

        <Container className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="animate-fade-up">
              <span className="eyebrow">Luxury Chauffeur and Black Car Service in Washington DC, Virginia &amp; Maryland</span>
              <span className="heading-xl mt-7 block text-ivory">
                Trusted Local Experts in <em className="gold-text font-normal">Luxury Transportation</em>
              </span>
            </h1>
            <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-ivory/75 [animation-delay:150ms]">
              Our DMV-based limo service offers reliable, safe, and VIP transportation tailored to your needs. With
              years of experience serving the community, we prioritize your safety and comfort for every ride.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:300ms]">
              <Link href="/contact" className="btn-gold">
                Book Now <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link href="/corporate-account-application" className="btn-ghost">
                Corporate Accounts
              </Link>
            </div>
            <dl className="animate-fade-up mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-8 [animation-delay:450ms]">
              {[
                ["24/7", "Availability"],
                ["DC · VA · MD", "Service area"],
                ["Flat", "Upfront rates"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-xl whitespace-nowrap text-gold sm:text-3xl">{v}</dd>
                  <dd className="mt-1 text-[0.65rem] tracking-[0.22em] text-smoke uppercase">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade-up relative mx-auto w-full max-w-[26rem] [animation-delay:250ms] sm:max-w-[22rem] lg:col-span-5 lg:max-w-[24rem]">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold/10 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[9/16] border border-gold/30 shadow-2xl shadow-black/70">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/video-poster.jpg"
                aria-label="Capital Black Car chauffeur opening the door of a black SUV at night in Washington, DC"
              >
                <source src="/video/ride-in-style.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 pt-20">
                <p className="font-display text-2xl text-ivory italic">Ride in style.</p>
                <p className="mt-1 text-[0.65rem] tracking-[0.24em] text-gold uppercase">Washington, DC — after dark</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── Highlights ───────────── */}
      <section aria-label="Why riders choose us" className="border-y border-white/[0.06] bg-coal">
        <Container className="grid grid-cols-2 divide-white/[0.06] lg:grid-cols-4 lg:divide-x">
          {highlights.map((h, i) => {
            const I = highlightIcons[i];
            return (
              <div key={h.title} className="flex items-start gap-4 px-2 py-8 lg:px-8 lg:py-10">
                <I className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <h2 className="text-sm font-semibold text-ivory">{h.title}</h2>
                  <p className="mt-1 text-sm text-smoke">{h.text}</p>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      {/* ───────────── Services ───────────── */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Airport, Corporate & Executive Car Service Across the DMV"
              intro="Premium transportation tailored to every occasion."
            />
            <Link href="/services" className="btn-ghost shrink-0 self-start lg:self-auto">
              View All Services <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const I = serviceIcons[i];
              return (
                <article key={s.slug} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-onyx sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 text-gold transition group-hover:bg-gold group-hover:text-ink">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm text-smoke/60">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl text-ivory">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-smoke">{s.text}</p>
                  <Link
                    href={`/services#${s.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.22em] text-gold uppercase opacity-80 transition group-hover:opacity-100"
                    aria-label={`Learn more about ${s.title}`}
                  >
                    Learn more <ArrowIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────────── The difference ───────────── */}
      <section className="relative overflow-hidden bg-coal py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/s-class-interior.jpg"
                alt="Rear cabin of a Mercedes-Benz S-Class with quilted leather seats and ambient lighting"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="card absolute -right-2 -bottom-8 max-w-[16rem] bg-ink/90 p-6 backdrop-blur-md sm:-right-8">
              <p className="font-display text-4xl text-gold">24/7</p>
              <p className="mt-2 text-sm text-smoke">Day or night, holidays or weekdays.</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="The Capital Black Car difference"
              title="Professional Chauffeurs and a Luxury Fleet"
              intro="Experienced, local, safe, VIP, reliable, and secure transportation in the DMV area."
            />
            <ul className="mt-12 space-y-8">
              {difference.map((d, i) => {
                const I = differenceIcons[i];
                return (
                  <li key={d.title} className="flex gap-5">
                    <I className="mt-1 h-6 w-6 shrink-0 text-gold" />
                    <div>
                      <h3 className="font-display text-xl text-ivory">{d.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-smoke">{d.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      {/* ───────────── Fleet marquee ───────────── */}
      <section aria-label="Our fleet" className="overflow-hidden border-y border-white/[0.06] py-8">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...fleet, ...fleet].map((v, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl text-ivory/70 italic sm:text-3xl" aria-hidden={i >= fleet.length}>
              {v}
              <span className="text-gold not-italic">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ───────────── Corporate ───────────── */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Corporate Accounts"
              title="Executive Car Service for Business Clients"
              intro="Tailored billing, priority booking, and dedicated account management for business clients."
            />
            <Link href="/corporate-account-application" className="btn-gold mt-10">
              Corporate Account Application <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="relative min-h-[18rem] overflow-hidden rounded-3xl sm:row-span-2">
              <Image
                src="/images/sprinter-interior.jpg"
                alt="Luxury Mercedes Sprinter executive interior with leather captain's chairs and conference table"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="card p-8">
              <BriefcaseIcon className="h-6 w-6 text-gold" />
              <h3 className="mt-6 font-display text-2xl text-ivory">Corporate Transportation</h3>
              <p className="mt-3 text-sm leading-relaxed text-smoke">
                Reliable, professional transportation for executives and business travelers. Punctual, discreet, and
                always impeccably presented.
              </p>
            </div>
            <div className="card p-8">
              <TagIcon className="h-6 w-6 text-gold" />
              <h3 className="mt-6 font-display text-2xl text-ivory">Fixed Pricing</h3>
              <p className="mt-3 text-sm leading-relaxed text-smoke">
                No surge pricing, no surprises. Transparent flat rates quoted upfront.
              </p>
              <Link href="/pricing" className="mt-6 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.22em] text-gold uppercase">
                See pricing <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── Testimonials ───────────── */}
      <section className="bg-coal py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Client Feedback" title="What Our Riders Say" align="center" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.title} className="card flex flex-col p-8 sm:p-10">
                <div className="flex gap-1 text-gold" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
                <h3 className="mt-6 font-display text-2xl text-ivory">{t.title}</h3>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ivory/75">
                  <p>“{t.quote}”</p>
                </blockquote>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── Flight lookup ───────────── */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-start gap-5">
              <PlaneIcon className="mt-1 h-7 w-7 shrink-0 text-gold" />
              <p className="text-base text-ivory/85">
                <strong className="font-semibold text-ivory">Flight Lookup</strong> — Enter your flight number at
                booking and we&rsquo;ll track it automatically for free.
              </p>
            </div>
            <a href={site.flightLookupUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost shrink-0">
              Flight Lookup <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>

      <CtaBand className="pt-16 pb-24 sm:pt-20 sm:pb-32" />
    </>
  );
}
