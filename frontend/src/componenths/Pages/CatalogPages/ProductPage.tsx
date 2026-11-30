import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../../../hooks/useProducts";
import { useCartStore } from "../../../store/useCartStore";
import { getImageUrl, FALLBACK_IMAGE, formatPrice } from "../../../lib/api";

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError, error } = useProduct(id);
  const addToCart = useCartStore((s) => s.addToCart);

  useEffect(() => {
    document.title = product
      ? `${product.name} · Roast & Bean`
      : "Roast & Bean";
    return () => {
      document.title = "Roast & Bean";
    };
  }, [product]);

  const backLink = (
    <Link
      to="/"
      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 hover:text-amber-700 transition-colors"
    >
      <span className="transition-transform duration-200 group-hover:-translate-x-1">
        ←
      </span>
      <span>Back to catalog</span>
    </Link>
  );

  if (isLoading) {
    return (
      <main className="max-w-5xl mx-auto px-5 py-10 sm:py-12 animate-pulse">
        <div className="h-4 bg-stone-200/80 rounded-full w-36 mb-8" />
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="aspect-square bg-stone-200/80 rounded-3xl" />
          <div className="space-y-5 py-2">
            <div className="h-3 bg-stone-200/80 rounded-full w-24" />
            <div className="h-10 bg-stone-200/80 rounded-xl w-3/4" />
            <div className="h-8 bg-stone-200/80 rounded-xl w-1/3" />
            <div className="pt-4 space-y-2.5">
              <div className="h-3.5 bg-stone-200/80 rounded-full w-full" />
              <div className="h-3.5 bg-stone-200/80 rounded-full w-5/6" />
              <div className="h-3.5 bg-stone-200/80 rounded-full w-2/3" />
            </div>
            <div className="h-12 bg-stone-200/80 rounded-full w-full mt-6" />
          </div>
        </div>
      </main>
    );
  }

  if (isError || !product) {
    return (
      <main className="max-w-2xl mx-auto px-5 py-16 sm:py-24">
        <div className="bg-stone-50/80 border border-dashed border-stone-300 rounded-3xl p-10 sm:p-14 text-center">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-400 mb-2">
            Unavailable
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 mb-3">
            Product not found
          </h1>
          <p className="text-stone-500 text-sm sm:text-base max-w-md mx-auto mb-8">
            {error instanceof Error
              ? error.message
              : "This product does not exist."}
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-stone-900 text-amber-300 hover:bg-stone-800 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] shadow-sm transition-all duration-200"
          >
            Back to catalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 sm:py-12">
      <div className="mb-8">{backLink}</div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="relative aspect-square bg-stone-100 rounded-3xl overflow-hidden border border-stone-200/80 shadow-xs">
          <img
            src={getImageUrl(product.imageUrl)}
            alt={product.name}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
          {product.roastLevel && (
            <span className="absolute top-4 left-4 bg-stone-950/85 backdrop-blur-md border border-stone-800/80 text-amber-300 text-[11px] uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full font-semibold">
              {product.roastLevel} roast
            </span>
          )}
        </div>
        <div className="flex flex-col py-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700">
            {product.category.replace("_", " ")}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 mt-2 mb-3 leading-tight">
            {product.name}
          </h1>
          <p className="font-serif text-3xl font-bold text-amber-800 mb-6">
            {formatPrice(product.price)}
          </p>
          <div className="border-t border-stone-200/80 pt-5 mb-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400 mb-2.5">
              Flavor &amp; Profile
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>
          </div>
          <div className="mb-7">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${
                product.inStock
                  ? "bg-emerald-50/80 text-emerald-800 border-emerald-200/80"
                  : "bg-rose-50/80 text-rose-800 border-rose-200/80"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  product.inStock ? "bg-emerald-500" : "bg-rose-500"
                }`}
              />
              {product.inStock ? "In Stock · Ready to Roast" : "Out of Stock"}
            </span>
          </div>
          <button
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 py-3.5 px-8 rounded-full font-semibold text-sm shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.99] disabled:from-stone-200 disabled:to-stone-200 disabled:text-stone-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
          >
            {product.inStock ? (
              <>
                <svg
                  className="w-4 h-4 stroke-[2.2]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                  />
                </svg>
                <span>Add to Cart · {formatPrice(product.price)}</span>
              </>
            ) : (
              "Out of Stock"
            )}
          </button>
        </div>
      </div>
    </main>
  );
};
