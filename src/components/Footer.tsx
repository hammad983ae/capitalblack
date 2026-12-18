import Image from "next/image";
import Link from "next/link";
import { nav, services, site } from "@/lib/site";
import { ChatIcon, PhoneIcon, PlaneIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-coal pb-28 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Image src="/images/logo.png" alt={site.name} width={150} height={224} className="h-auto w-[130px]" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-smoke">
            Luxury Chauffeur and Black Car Service in Washington DC, Virginia &amp; Maryland. {site.tagline}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase">Explore</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ivory/75 hover:text-gold">
                  {n.label === "Corporate" ? "Corporate Accounts" : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase">Services</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="text-ivory/75 hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase">Contact</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a href={site.phones.office.href} className="group flex items-center gap-3 text-ivory/85 hover:text-gold">
                <PhoneIcon className="h-4 w-4 text-gold" />
                <span>
                  <span className="block text-[0.65rem] tracking-[0.2em] text-smoke uppercase">Office</span>
                  {site.phones.office.display}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phones.mobile.href} className="flex items-center gap-3 text-ivory/85 hover:text-gold">
                <PhoneIcon className="h-4 w-4 text-gold" />
                <span>
                  <span className="block text-[0.65rem] tracking-[0.2em] text-smoke uppercase">Mobile</span>
                  {site.phones.mobile.display}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phones.sms} className="flex items-center gap-3 text-ivory/85 hover:text-gold">
                <ChatIcon className="h-4 w-4 text-gold" /> Text Us
              </a>
            </li>
            <li>
              <a
                href={site.flightLookupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ivory/85 hover:text-gold"
              >
                <PlaneIcon className="h-4 w-4 text-gold" /> Flight Lookup
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="hairline" />
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-xs text-smoke/70 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Serving Washington DC · Northern Virginia · Maryland — 24/7</p>
      </div>
    </footer>
  );
}

/** Sticky call / book bar shown on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-ink/90 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl lg:hidden">
      <a href={site.phones.mobile.href} className="flex items-center justify-center gap-2 rounded-full py-3 text-[0.68rem] font-semibold tracking-[0.18em] text-ivory uppercase">
        <PhoneIcon className="h-4 w-4 text-gold" /> Call
      </a>
      <a href={site.phones.sms} className="flex items-center justify-center gap-2 rounded-full py-3 text-[0.68rem] font-semibold tracking-[0.18em] text-ivory uppercase">
        <ChatIcon className="h-4 w-4 text-gold" /> Text
      </a>
      <Link href="/contact" className="flex items-center justify-center rounded-full bg-gold py-3 text-[0.68rem] font-semibold tracking-[0.18em] text-ink uppercase">
        Book
      </Link>
    </div>
  );
}
