import Image from "next/image";
import Button from "./Button";
import SectionContainer from "./SectionContainer";

export default function AboutSection() {
  return (
    <SectionContainer>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] w-full">
          <Image src="/images/about.svg" alt="About Bookanic" fill className="rounded-2xl object-cover" />
        </div>
        <div>
          <h2 className="section-title">About Bookanic</h2>
          <p className="section-subtitle">We are a Hyderabad-based firm helping Indian businesses stay financially organized and legally compliant.</p>
          <p className="mt-4 text-slate-600">From daily bookkeeping to annual ROC filings, our team works as your extended finance department with clear communication and on-time delivery.</p>
          <p className="mt-6"><Button href="/about">Learn More About Us</Button></p>
        </div>
      </div>
    </SectionContainer>
  );
}
