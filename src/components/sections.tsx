import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { ArrowIcon, ChatIcon, PhoneIcon } from "./icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <Tag className="heading-lg mt-5 text-ivory">{title}</Tag>
      {intro && <p className="mt-5 text-base leading-relaxed text-smoke sm:text-lg">{intro}</p>}
    </div>
  );
}

/** Hero used on inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  imageAlt: string;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(172,157,114,0.16),transparent_55%)]" />
      <Container>
        <nav aria-label="Breadcrumb" className="animate-fade-up mb-10 text-[0.68rem] tracking-[0.24em] text-smoke uppercase">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.path} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-gold/60">/</span>
                <span aria-current="page" className="text-ivory/80">{c.name}</span>
              </li>
            ))}
          </ol>
        </nav>
        <div className="animate-fade-up max-w-4xl [animation-delay:120ms]">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading-xl mt-6 text-ivory">{title}</h1>
          {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/75">{intro}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Ready to Ride?",
  text = "Reserve your luxury transportation in seconds.",
  className = "py-24 sm:py-32",
}: {
  title?: string;
  text?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <Container>
        <div className="grain relative isolate overflow-hidden rounded-[2rem] border border-gold/20 px-6 py-16 text-center sm:px-16 sm:py-24">
          <Image src="/images/escalade-private-jet.jpg" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-20 object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-ink/85 to-ink/60" />
          <p className="eyebrow justify-center">24/7 Reservations</p>
          <h2 className="heading-lg mt-6 text-ivory">
            <span className="gold-text">{title}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ivory/75">{text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-gold">
              Reserve Now <ArrowIcon className="h-4 w-4" />
            </Link>
            <a href={site.phones.mobile.href} className="btn-ghost">
              <PhoneIcon className="h-4 w-4" /> Call Now
            </a>
            <a href={site.phones.sms} className="btn-ghost">
              <ChatIcon className="h-4 w-4" /> Text Us
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
