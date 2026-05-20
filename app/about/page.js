import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionContainer from "@/components/SectionContainer";
import TeamCard from "@/components/TeamCard";
import CTASection from "@/components/CTASection";
import { teamMembers } from "@/data/team";
import { companyStats } from "@/data/stats";
import { siteInfo } from "@/data/siteInfo";

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle={siteInfo.tagline} showCta={false} />
      <SectionContainer>
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <figure className="relative aspect-video w-full">
            <Image src="/images/about.svg" alt="Our office" fill className="rounded-2xl object-cover" />
          </figure>
          <article>
            <h2 className="section-title">Who We Are</h2>
            <p className="mt-4 text-slate-600">{siteInfo.description}</p>
          </article>
        </section>
      </SectionContainer>
      <SectionContainer background="gray">
        <section className="grid gap-8 md:grid-cols-2">
          <article className="card-hover">
            <h2 className="text-xl font-bold text-primary">Our Mission</h2>
            <p className="mt-3 text-slate-600">To make accounting and compliance simple, affordable, and transparent for every Indian business.</p>
          </article>
          <article className="card-hover">
            <h2 className="text-xl font-bold text-primary">Our Vision</h2>
            <p className="mt-3 text-slate-600">To be the most trusted compliance partner for SMEs across India by 2030.</p>
          </article>
        </section>
      </SectionContainer>
      <SectionContainer>
        <h2 className="section-title text-center">By The Numbers</h2>
        <ul className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {companyStats.map((s) => (
            <li key={s.id} className="card-hover text-center">
              <p className="text-3xl font-bold text-primary">{s.value}</p>
              <p className="mt-1 text-slate-600">{s.label}</p>
            </li>
          ))}
        </ul>
      </SectionContainer>
      <SectionContainer background="gray">
        <h2 className="section-title text-center">Meet Our Team</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((m) => (
            <li key={m.id}><TeamCard member={m} /></li>
          ))}
        </ul>
      </SectionContainer>
      <CTASection />
    </>
  );
}
