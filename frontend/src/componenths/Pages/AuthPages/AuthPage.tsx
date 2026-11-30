import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register } from "../../../lib/authApi";

export const AuthPage = ({ mode }: { mode: "login" | "register" }) => {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-stone-50/70 border border-stone-200/90 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all";

  return (
    <main className="max-w-md mx-auto px-5 py-14 sm:py-20">
      <div className="text-center mb-8">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
          {isLogin ? "Welcome Back" : "Join the Roastery"}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
          {isLogin ? "Sign in" : "Create account"}
        </h1>
      </div>
      {error && (
        <div className="bg-rose-50/90 border border-rose-200 text-rose-900 px-4 py-3 rounded-2xl text-sm mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-0.5">
            Authentication Error
          </p>
          <p>{error}</p>
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white p-6 sm:p-8 border border-stone-200/80 rounded-3xl shadow-xs"
      >
        {!isLogin && (
          <div>
            <label
              htmlFor="name"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
            >
              Name
            </label>
            <input
              id="name"
              required
              minLength={2}
              placeholder="Jane Doe"
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
        )}
        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="jane@example.com"
            className={inputClass}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={isLogin ? 1 : 8}
            placeholder="••••••••"
            className={inputClass}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 py-3 px-6 rounded-full font-semibold text-sm shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 mt-2 cursor-pointer"
        >
          {loading ? "Please wait..." : isLogin ? "Sign in" : "Sign up"}
        </button>
      </form>
      <p className="text-sm text-stone-500 mt-6 text-center">
        {isLogin ? "No account yet? " : "Already registered? "}
        <Link
          to={isLogin ? "/register" : "/login"}
          className="text-amber-700 font-semibold hover:text-amber-600 underline underline-offset-4 transition-colors"
        >
          {isLogin ? "Sign up" : "Sign in"}
        </Link>
      </p>
    </main>
  );
};
