import Image from "next/image";
import Button from "./Button";

export default function HeroBanner() {
  return (
    <section className="relative flex min-h-[85vh] items-center">
      <Image
        src="/images/hero.svg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
        aria-hidden
      />

      <div className="absolute inset-0 bg-gradient-to-r from-primary-deepest/90 via-primary-darker/75 to-primary-dark/60" />

      <div className="relative z-10 w-full">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-light">
              Indian Accounting & Compliance
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
              Simplify Your Books, GST & Tax Compliance
            </h1>
            <p className="mt-5 text-base text-primary-light md:text-lg">
              Bookanic helps startups and SMEs with bookkeeping, GST, income tax,
              ROC, payroll, and audit support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" className="bg-white text-primary hover:bg-primary-muted">
                Book Consultation
              </Button>
              <Button
                href="/services"
                variant="secondary"
                className="border-white text-white hover:bg-white/10"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
