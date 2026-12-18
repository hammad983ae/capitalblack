import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, BriefcaseIcon, PhoneIcon, PlaneIcon, TagIcon } from "@/components/icons";
import { Container, CtaBand, PageHero } from "@/components/sections";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/components/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Transparent Limo & Black Car Pricing in the DMV",
  description:
    "Straightforward flat-rate pricing for limo and black car service in Washington DC, Virginia and Maryland. No surge pricing, no surprises — request your quote.",
  path: "/pricing",
});

const points = [
  { Icon: TagIcon, title: "Fixed Pricing", text: "No surge pricing, no surprises. Transparent flat rates quoted upfront." },
  {
    Icon: PlaneIcon,
    title: "Flight Lookup",
    text: "Enter your flight number at booking and we'll track it automatically for free.",
  },
  {
    Icon: BriefcaseIcon,
    title: "Volume Discounts",
    text: "Unlock preferred pricing and custom rate structures as your monthly trip volume grows.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Pricing", path: "/pricing" }])} />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Transparent Pricing for Our <em className="gold-text font-normal">Limo Services</em>
          </>
        }
        intro="Explore our straightforward rates tailored to suit different needs and budgets. Our transparent pricing ensures you’re well-informed before making your reservation."
        image="/images/escalade-private-jet.jpg"
        imageAlt="Black Cadillac Escalades on an airport ramp beside a private jet"
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
      >
        <Link href="/contact" className="btn-gold">
          Request a Quote <ArrowIcon className="h-4 w-4" />
        </Link>
        <a href={site.phones.office.href} className="btn-ghost">
          <PhoneIcon className="h-4 w-4" /> {site.phones.office.display}
        </a>
      </PageHero>

      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/escalade-private-jet.jpg"
              alt="Capital Black Car Cadillac Escalades at a private aviation terminal"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Your quote</p>
            <h2 className="heading-lg mt-5 text-ivory">Contact A Capital Black Car Service Expert</h2>
            <p className="mt-5 text-lg leading-relaxed text-smoke">
              Contact A Capital Black Car Service Expert for information. By Submitting Contact Form.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <a href={site.phones.office.href} className="card group p-6 transition hover:border-gold/40">
                <p className="text-[0.65rem] tracking-[0.24em] text-smoke uppercase">Office</p>
                <p className="mt-2 font-display text-2xl text-ivory group-hover:text-gold">+1 703-828-8428</p>
              </a>
              <a href={site.phones.mobile.href} className="card group p-6 transition hover:border-gold/40">
                <p className="text-[0.65rem] tracking-[0.24em] text-smoke uppercase">Mobile</p>
                <p className="mt-2 font-display text-2xl text-ivory group-hover:text-gold">+1 571-599-9040</p>
              </a>
            </div>
            <Link href="/contact" className="btn-gold mt-8">
              Submit Contact Form <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-coal py-24 sm:py-28">
        <Container className="grid gap-6 md:grid-cols-3">
          {points.map(({ Icon, title, text }) => (
            <div key={title} className="card p-8">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-6 font-display text-2xl text-ivory">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-smoke">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
