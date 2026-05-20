import SectionContainer from "./SectionContainer";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";

export default function ServicesOverview() {
  return (
    <SectionContainer background="gray">
      <h2 className="section-title text-center">Our Services</h2>
      <p className="section-subtitle mx-auto text-center">End-to-end accounting and compliance for Indian businesses.</p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.id}><ServiceCard service={s} /></li>
        ))}
      </ul>
    </SectionContainer>
  );
}
