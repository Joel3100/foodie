import TestimonialCard from "../ui/TestimonialCard";
import { testimonials } from "../../data/testimonials";

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-6 md:px-12 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What our customers say?
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Our customers love us ── here's what they have to say.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
