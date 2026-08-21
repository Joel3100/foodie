import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = login(form.email, form.password);
    if (!result.success) {
      setError(result.error ?? "Something went wrong.");
      return;
    }
    navigate("/cart");
  };

  return (
    <section className="flex justify-center px-6 py-20">
      <div className="w-full max-w-sm">
        <h1 className="mb-8 text-2xl font-bold text-center">Log in</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-500"
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="text-brand-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;