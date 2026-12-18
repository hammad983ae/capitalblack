import Link from "next/link";
import { Container } from "@/components/sections";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-20">
      <Container className="text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="heading-xl mt-6 text-ivory">
          A wrong <em className="gold-text font-normal">turn</em>.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-smoke">The page you were looking for isn&rsquo;t here. Let us take you back.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">
            Back to Home
          </Link>
          <Link href="/contact" className="btn-ghost">
            Book a Ride
          </Link>
        </div>
      </Container>
    </section>
  );
}
