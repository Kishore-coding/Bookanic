import SectionContainer from "./SectionContainer";
import { whyChooseUs } from "@/data/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <SectionContainer>
      <h2 className="section-title text-center">Why Choose Us</h2>
      <p className="section-subtitle mx-auto text-center">Trusted by startups, traders, and growing companies across India.</p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((item) => (
          <li key={item.id} className="card-hover text-center">
            <span className="text-4xl">{item.icon}</span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-slate-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
