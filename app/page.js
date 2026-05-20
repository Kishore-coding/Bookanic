import HeroBanner from "@/components/HeroBanner";
import ServicesOverview from "@/components/ServicesOverview";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ServicesOverview />
      <AboutSection />
      <WhyChooseUs />
      <TestimonialSlider />
      <CTASection />
    </>
  );
}
