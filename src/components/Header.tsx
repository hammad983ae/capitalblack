"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <Image src="/images/emblem.png" alt="" width={44} height={44} priority className="h-11 w-11" />
          <span className="leading-none">
            <span className="block font-display text-xl tracking-[0.18em] text-ivory uppercase">Capital</span>
            <span className="mt-1 block text-[0.58rem] font-semibold tracking-[0.42em] text-gold uppercase">
              Black Car Services
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-[0.72rem] font-semibold tracking-[0.24em] uppercase transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-ivory/80"
                }`}
              >
                {item.label}
                {active && <span className="absolute -bottom-2 left-0 h-px w-full bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={site.phones.mobile.href} className="flex items-center gap-2 text-sm text-ivory/85 hover:text-gold">
            <PhoneIcon className="h-4 w-4 text-gold" />
            {site.phones.mobile.display}
          </a>
          <Link href="/contact" className="btn-gold !px-6 !py-3">
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ivory lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/[0.06] bg-ink px-5 pt-8 pb-12 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-5 font-display text-3xl text-ivory hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 grid gap-3">
          <Link href="/contact" className="btn-gold" onClick={() => setOpen(false)}>
            Book Now
          </Link>
          <a href={site.phones.office.href} className="btn-ghost">
            Office {site.phones.office.display}
          </a>
          <a href={site.phones.mobile.href} className="btn-ghost">
            Mobile {site.phones.mobile.display}
          </a>
        </div>
      </div>
    </header>
  );
}
