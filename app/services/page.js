import PageHero from "@/components/PageHero";
import SectionContainer from "@/components/SectionContainer";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" subtitle="Complete accounting, tax, and compliance solutions for Indian businesses." />
      <SectionContainer>
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.id}><ServiceCard service={s} detailed /></li>
          ))}
        </ul>
      </SectionContainer>
      <CTASection />
    </>
  );
}
