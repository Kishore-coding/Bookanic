import Button from "./Button";

export default function PageHero({ title, subtitle, showCta = true }) {
  return (
    <section className="bg-gradient-to-br from-primary-darker to-primary py-16 text-white md:py-20">
      <div className="section-container text-center">
        <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-primary-light md:text-lg">
            {subtitle}
          </p>
        )}
        {showCta && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact" className="bg-white text-primary hover:bg-primary-muted">
              Book Consultation
            </Button>
            <Button
              href="/services"
              variant="secondary"
              className="border-white text-white hover:bg-white/10"
            >
              View Services
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
