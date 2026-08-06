import { useState, type FormEvent } from "react";
import { siteConfig } from "../config/sites";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // NOTE: this is a template placeholder — it does not send a real email.
    // Wire this up to a service like EmailJS or Formspree, or your own
    // backend endpoint, before deploying to production.
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">Contact Us</h1>
        <p className="max-w-xl mx-auto text-gray-600">
          Have a question or feedback? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 max-w-4xl mx-auto">
        <div>
          <h2 className="mb-4 text-xl font-semibold">Get in Touch</h2>
          <ul className="space-y-3 text-gray-600">
            <li>📍 {siteConfig.contact.address}</li>
            <li>📞 {siteConfig.contact.phone}</li>
            <li>✉️ {siteConfig.contact.email}</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            required
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />
          <input
            type="email"
            required
            placeholder="Your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />
          <textarea
            required
            placeholder="Your message"
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-brand-500"
          />
          <button
            type="submit"
            className="px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
          >
            Send Message
          </button>
          {submitted && (
            <p className="text-sm text-green-600">
              Thanks! This is a template demo — connect a real email service to
              receive messages.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
