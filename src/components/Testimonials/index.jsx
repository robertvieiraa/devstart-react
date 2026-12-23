import { CardTestimonial } from "../CardTestimonial/index.jsx";
import { SessionHeader } from "../SectionHeader";
import { testimonials } from "./data.js";

export const Testimonials = () => {
  return (
    <section className="my-25 m-auto max-w-[1300px]">
      <SessionHeader eyebrow="Depoimentos" title="O que nossos alunos dizem" />
      <ul className="flex justify-evenly gap-6 mt-8">
        {testimonials.map((testimonial, index) => (
          <CardTestimonial item={testimonial} key={index} />
        ))}
      </ul>
    </section>
  );
};
