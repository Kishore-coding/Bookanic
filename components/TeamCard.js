import Image from "next/image";

export default function TeamCard({ member }) {
  return (
    <article className="card-hover text-center">
      <Image src={member.image} alt={member.name} width={120} height={120} className="mx-auto rounded-full" />
      <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
      <p className="text-sm font-medium text-primary">{member.role}</p>
      <p className="mt-2 text-sm text-slate-600">{member.bio}</p>
    </article>
  );
}
