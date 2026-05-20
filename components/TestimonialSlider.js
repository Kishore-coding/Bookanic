"use client";

import Slider from "react-slick";
import Image from "next/image";
import RatingStars from "./RatingStars";
import SectionContainer from "./SectionContainer";
import { testimonials } from "@/data/testimonials";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: true,
};

export default function TestimonialSlider({ title = "What Our Clients Say" }) {
  return (
    <SectionContainer background="gray">
      <h2 className="section-title text-center">{title}</h2>
      <p className="section-subtitle mx-auto text-center">Real feedback from businesses we support.</p>
      <div className="testimonial-slider mx-auto mt-10 max-w-3xl px-4">
        <Slider {...settings}>
          {testimonials.map((t) => (
            <article key={t.id} className="card-hover mx-2 text-center">
              <Image src={t.image} alt={t.name} width={64} height={64} className="mx-auto rounded-full" />
              <RatingStars rating={t.rating} />
              <p className="mt-4 text-slate-600 italic">&ldquo;{t.text}&rdquo;</p>
              <h3 className="mt-4 font-semibold text-slate-900">{t.name}</h3>
              <p className="text-sm text-slate-500">{t.role}</p>
            </article>
          ))}
        </Slider>
      </div>
    </SectionContainer>
  );
}
