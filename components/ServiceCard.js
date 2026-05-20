import Button from "./Button";

export default function ServiceCard({ service, detailed = false }) {
  return (
    <article className="card-hover flex h-full flex-col">
      <span className="text-4xl">{service.icon}</span>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{service.title}</h3>
      <p className="mt-2 flex-1 text-slate-600">{detailed ? service.description : service.shortDescription}</p>
      {detailed && <p className="mt-6"><Button href="/contact" variant="secondary">Learn More</Button></p>}
    </article>
  );
}
