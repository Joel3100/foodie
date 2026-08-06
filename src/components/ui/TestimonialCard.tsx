import type { Testimonial } from "../../types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const safeStarCount = Math.max(0, Math.min(5, Math.round(testimonial.rating)));

  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition hover:scale-105 duration-300">
      <div className="flex items-center mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />

        <div className="ml-3">
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-gray-500 text-sm">{testimonial.role}</p>
        </div>
      </div>

      <p className="text-gray-600 mb-4 italic">"{testimonial.quote}"</p>

      <div className="text-yellow-500 font-semibold">
        {"⭐".repeat(safeStarCount)}
      </div>
    </div>
  );
}

export default TestimonialCard;
