import PageHero from "@/components/PageHero";
import SectionContainer from "@/components/SectionContainer";
import ContactForm from "@/components/ContactForm";
import { siteInfo } from "@/data/siteInfo";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="We would love to hear about your business needs." showCta={false} />
      <SectionContainer>
        <section className="grid gap-10 lg:grid-cols-2">
          <article>
            <h2 className="section-title">Send a Message</h2>
            <p className="section-subtitle">Fill out the form and we will get back within 24 hours.</p>
            <p className="mt-6"><ContactForm /></p>
          </article>
          <article>
            <h2 className="section-title">Get In Touch</h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li><strong className="text-slate-900">Address:</strong> {siteInfo.address}</li>
              <li><strong className="text-slate-900">Email:</strong> {siteInfo.email}</li>
              <li><strong className="text-slate-900">Phone:</strong> {siteInfo.phone}</li>
            </ul>
            <p className="mt-8 flex h-64 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500">
              Google Map Placeholder
            </p>
          </article>
        </section>
      </SectionContainer>
    </>
  );
}
