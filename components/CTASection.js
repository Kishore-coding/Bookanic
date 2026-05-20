import SectionContainer from "./SectionContainer";
import Button from "./Button";

export default function CTASection({ title = "Ready to simplify your compliance?", subtitle = "Book a free consultation with our experts today." }) {
  return (
    <SectionContainer background="primary">
      <div className="text-center">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-light">{subtitle}</p>
        <p className="mt-8"><Button href="/contact" className="bg-white text-primary hover:bg-primary-muted">Book Consultation</Button></p>
      </div>
    </SectionContainer>
  );
}
