import TestimonialCard from "../ui/TestimonialCard";

function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      avatar: "https://randomuser.me/api/portraits/women/79.jpg",
      name: "Emily R.",
      role: "Food Blogger",
      quote: "Amazing service and fresh meals delivered on time!",
      rating: 5,
    },

    {
      id: 2,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "James K.",
      role: "Software Engineer",
      quote: "I love how fasy they deliver and the meals are always fresh.",
      rating: 4,
    },

    {
      id: 3,
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      name: "Sophia L.",
      role: "Entrepreneur",
      quote: "The food quality is unmatched. Highly recommend!",
      rating: 5,
    },
  ];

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
          <TestimonialCard
            key={testimonial.id}
            avatar={testimonial.avatar}
            name={testimonial.name}
            role={testimonial.role}
            quote={testimonial.quote}
            rating={testimonial.rating}
          />
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
