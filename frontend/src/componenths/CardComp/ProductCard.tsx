import { Link } from "react-router-dom";
import type { Product } from "../../types/types";
import { useCartStore } from "../../store/useCartStore";
import { getImageUrl, FALLBACK_IMAGE, formatPrice } from "../../lib/api";

type Props = { product: Product; index?: number };

export const ProductCard = ({ product, index = 0 }: Props) => {
  const addToCart = useCartStore((s) => s.addToCart);

  return (
    <article
      style={{ animationDelay: `${index * 60}ms` }}
      className="fade-up relative bg-white border border-stone-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-stone-300/90 transition-all duration-300 flex flex-col group"
    >
      <div className="relative w-full aspect-square bg-stone-100 overflow-hidden">
        <img
          src={getImageUrl(product.imageUrl)}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {product.roastLevel && (
          <span className="absolute top-3.5 right-3.5 bg-stone-950/85 backdrop-blur-md border border-stone-800/80 text-amber-300 text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full font-semibold">
            {product.roastLevel} roast
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-stone-950/45 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-stone-950/90 border border-stone-800 text-stone-200 text-[11px] uppercase tracking-[0.2em] font-semibold px-4 py-1.5 rounded-full">
              Out of stock
            </span>
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-1">
          {product.category.replace("_", " ")}
        </span>
        <h3 className="font-serif font-bold text-xl tracking-tight text-stone-950 mb-1.5 group-hover:text-amber-800 transition-colors leading-snug">
          <Link
            to={`/product/${product.id}`}
            className="after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-stone-500 text-sm line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>
      <div className="px-5 sm:px-6 pb-5 pt-4 flex items-center justify-between gap-3 border-t border-stone-100">
        <span className="font-serif text-xl font-bold text-amber-800">
          {formatPrice(product.price)}
        </span>
        <button
          disabled={!product.inStock}
          onClick={() => addToCart(product)}
          className="relative z-10 inline-flex items-center justify-center bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 px-4 py-2 rounded-full text-xs font-semibold tracking-wide shadow-sm shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:from-stone-200 disabled:to-stone-200 disabled:text-stone-400 disabled:shadow-none disabled:cursor-not-allowed"
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
};

export const ProductCardSkeleton = () => (
  <div className="bg-white border border-stone-200/80 rounded-2xl overflow-hidden animate-pulse">
    <div className="aspect-square bg-stone-200/80" />
    <div className="p-5 sm:p-6 space-y-3">
      <div className="h-2.5 bg-stone-200/80 rounded-full w-20" />
      <div className="h-5 bg-stone-200/80 rounded-lg w-2/3" />
      <div className="h-3.5 bg-stone-200/80 rounded-full w-full" />
      <div className="h-3.5 bg-stone-200/80 rounded-full w-4/5" />
    </div>
    <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-stone-100 flex items-center justify-between">
      <div className="h-6 bg-stone-200/80 rounded-lg w-16" />
      <div className="h-8 bg-stone-200/80 rounded-full w-28" />
    </div>
  </div>
);
