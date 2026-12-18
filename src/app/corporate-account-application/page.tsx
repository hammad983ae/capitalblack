import type { ComponentType, SVGProps } from "react";
import { ChartIcon, ClockIcon, HeadsetIcon, InvoiceIcon, TagIcon, UserIcon } from "@/components/icons";
import { InquiryForm } from "@/components/InquiryForm";
import { Container, PageHero, SectionHeading } from "@/components/sections";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/components/seo";
import { corporateBenefits } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Corporate Account Application — Executive Car Service",
  description:
    "Open a Capital Black Car corporate account: priority booking, consolidated monthly invoicing, a dedicated account manager and volume discounts across DC/DMV.",
  path: "/corporate-account-application",
});

const icons: ComponentType<SVGProps<SVGSVGElement>>[] = [ClockIcon, InvoiceIcon, UserIcon, TagIcon, ChartIcon, HeadsetIcon];

export default function CorporatePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Corporate Account Application", path: "/corporate-account-application" }])} />

      <PageHero
        eyebrow="Corporate Accounts"
        title={
          <>
            Corporate Account <em className="gold-text font-normal">Application</em>
          </>
        }
        intro="Partner with Capital Black Car for dependable, luxury transportation across the Washington DC/DMV region. Open a corporate account to enjoy streamlined billing, priority availability for your executives and guests, and the support of a dedicated account manager focused on your travel needs."
        image="/images/sprinter-interior.jpg"
        imageAlt="Executive Mercedes Sprinter interior with leather seating for corporate travel"
        crumbs={[{ name: "Corporate Account Application", path: "/corporate-account-application" }]}
      />

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="heading-lg text-ivory">Corporate Account Details</h2>
              <p className="mt-5 text-smoke">
                Provide your company information and preferences so we can tailor your account setup, billing, and
                service experience to your organization.
              </p>
              <p className="mt-5 text-smoke">
                Complete the application below and a member of our corporate services team will follow up promptly to
                finalize your account details.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <InquiryForm
              kind="corporate"
              submitLabel="Submit Application"
              successTitle="Application received."
              successText="Thank you for applying for a Capital Black Car corporate account. A member of our corporate services team will follow up promptly to finalize your account details."
            />
          </div>
        </Container>
      </section>

      <section className="bg-coal py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Why partner with us"
            title="Benefits of a Capital Black Car Corporate Account"
            intro="Designed for law firms, consulting practices, government contractors, embassies, and enterprises that demand reliability, discretion, and exceptional service on every trip."
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {corporateBenefits.map((b, i) => {
              const I = icons[i];
              return (
                <div key={b.title} className="bg-coal p-8 sm:p-10">
                  <I className="h-6 w-6 text-gold" />
                  <h3 className="mt-6 font-display text-2xl text-ivory">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-smoke">{b.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
