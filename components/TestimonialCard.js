import Image from "next/image";
import RatingStars from "./RatingStars";

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="card-hover h-full">
      <Image src={testimonial.image} alt={testimonial.name} width={56} height={56} className="rounded-full" />
      <RatingStars rating={testimonial.rating} />
      <p className="mt-3 text-slate-600">&ldquo;{testimonial.text}&rdquo;</p>
      <h3 className="mt-4 font-semibold">{testimonial.name}</h3>
      <p className="text-sm text-slate-500">{testimonial.role}</p>
    </article>
  );
}
