import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <main className="max-w-xl mx-auto px-5 py-20 sm:py-28">
    <div className="bg-stone-50/80 border border-stone-200/80 rounded-3xl p-10 sm:p-14 text-center shadow-xs">
      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-3">
        Lost in the Roast
      </span>
      <p className="font-serif text-6xl sm:text-7xl font-bold tracking-tight text-amber-800 mb-3 leading-none">
        404
      </p>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 mb-2.5">
        Page not found
      </h1>
      <p className="text-stone-500 text-sm sm:text-base max-w-sm mx-auto leading-relaxed mb-8">
        The page you are looking for does not exist
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-semibold text-sm px-7 py-3 rounded-full shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.98] transition-all duration-200"
      >
        Back to catalog
      </Link>
    </div>
  </main>
);
