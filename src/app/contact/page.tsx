import { ChatIcon, ClockIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { InquiryForm } from "@/components/InquiryForm";
import { Container, PageHero } from "@/components/sections";
import { JsonLd, breadcrumbSchema, businessId, pageMetadata } from "@/components/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Book a Luxury Ride — Contact Capital Black Car",
  description:
    "Book, inquire or request a quote for luxury limo and black car service in the DMV. Call +1 (571) 599-9040, text us, or reserve online 24/7.",
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { Icon: PhoneIcon, label: "Office", value: site.phones.office.display, href: site.phones.office.href },
    { Icon: PhoneIcon, label: "Mobile", value: site.phones.mobile.display, href: site.phones.mobile.href },
    { Icon: ChatIcon, label: "Text us", value: site.phones.mobile.display, href: site.phones.sms },
    { Icon: MapPinIcon, label: "Based in", value: "Washington, DC", href: site.mapsUrl, external: true },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${site.url}/contact`,
            name: "Contact Capital Black Car Services",
            about: { "@id": businessId },
          },
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Reach Out for <em className="gold-text font-normal">Luxurious Rides</em>
          </>
        }
        intro="Our reliable limo service is available for booking through multiple channels. Whether you prefer phone, email, or online form, we make it easy to reserve a VIP ride in the DMV area anytime you need it."
        image="/images/fleet-lineup.jpg"
        imageAlt="Capital Black Car fleet lined up outside a Washington, DC hotel"
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl text-ivory">Contact +1 (571) 599-9040</h2>
              <p className="mt-4 text-smoke">
                Contact us anytime to inquire, book, or request a quote for luxury limo services in the DMV area.
              </p>
              <ul className="mt-10 space-y-3">
                {channels.map(({ Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="card group flex items-center gap-5 p-5 transition hover:border-gold/40"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-[0.65rem] tracking-[0.24em] text-smoke uppercase">{label}</span>
                        <span className="mt-0.5 block text-ivory group-hover:text-gold">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-3 text-sm text-smoke">
                <ClockIcon className="h-5 w-5 text-gold" /> 24/7 Availability — day or night, holidays or weekdays.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <h2 className="sr-only">Reservation request form</h2>
            <InquiryForm
              kind="booking"
              submitLabel="Request Reservation"
              successTitle="Thank you for your response. ✨"
              successText="Thank you for contacting Capital Black Car Services. We look forward to completing your request. For any questions, please contact 703-828-8428 to speak with a live agent."
            />
          </div>
        </Container>
      </section>
    </>
  );
}
