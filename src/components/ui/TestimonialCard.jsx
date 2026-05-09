function TestimonialCard({ avatar, name, role, quote, rating }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition hover:scale-105 duration-300">
      <div className="flex items-center mb-4">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>

      <p className="text-gray-600 mb-4 italic">{quote}</p>

      <div className="text-yellow-500 font-semibold">{"⭐".repeat(rating)}</div>
    </div>
  );
}

export default TestimonialCard;
