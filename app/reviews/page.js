import PageHero from "@/components/PageHero";
import SectionContainer from "@/components/SectionContainer";
import TestimonialCard from "@/components/TestimonialCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import { testimonials } from "@/data/testimonials";

export default function ReviewsPage() {
  return (
    <>
      <PageHero title="Client Reviews" subtitle="See what businesses say about working with Bookanic." showCta={false} />
      <SectionContainer>
        <ul className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.id}><TestimonialCard testimonial={t} /></li>
          ))}
        </ul>
      </SectionContainer>
      <TestimonialSlider title="Featured Testimonials" />
      <CTASection title="Join our happy clients" subtitle="Start with a free consultation today." />
    </>
  );
}
