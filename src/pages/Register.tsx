import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = register(form.name, form.email, form.password);
    if (!result.success) {
      setError(result.error ?? "Something went wrong.");
      return;
    }
    navigate("/cart");
  };

  return (
    <section className="flex justify-center px-6 py-20">
      <div className="w-full max-w-sm">
        <h1 className="mb-2 text-2xl font-bold text-center">Create an account</h1>
        <p className="mb-8 text-sm text-center text-gray-500">
          Demo account — for template preview purposes only.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
