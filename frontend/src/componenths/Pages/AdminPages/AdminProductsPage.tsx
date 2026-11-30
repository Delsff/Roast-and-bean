import { useEffect, useState } from "react";
import { http } from "../../../lib/http";
import { getImageUrl, FALLBACK_IMAGE, formatPrice } from "../../../lib/api";
import type { Product } from "../../../types/types";
import { ProductForm } from "./ProductForm";
import { useQueryClient } from "@tanstack/react-query";

export const AdminProductsPage = () => {
  const queryClient = useQueryClient();
  const refreshCatalog = () =>
    queryClient.invalidateQueries({ queryKey: ["products"] });

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Product | "new" | null>(null);

  useEffect(() => {
    http<Product[]>("/api/products")
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSaved = (saved: Product) => {
    setProducts((prev) =>
      prev.some((p) => p.id === saved.id)
        ? prev.map((p) => (p.id === saved.id ? saved : p))
        : [...prev, saved],
    );
    setEditing(null);
    refreshCatalog();
  };

  const toggleStock = async (product: Product) => {
    try {
      const updated = await http<Product>(`/api/products/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify({ inStock: !product.inStock }),
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p)),
      );
      refreshCatalog();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update");
    }
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await http<void>(`/api/products/${product.id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      refreshCatalog();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete");
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
            Store Management
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
            Products
          </h1>
        </div>
        {editing === null && (
          <button
            onClick={() => setEditing("new")}
            className="inline-flex items-center gap-2 bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 px-5 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <span>+ Add product</span>
          </button>
        )}
      </div>
      {error && (
        <div className="bg-rose-50/90 border border-rose-200 text-rose-900 px-5 py-4 rounded-2xl mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-0.5">
            Error
          </p>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {editing !== null && (
        <div className="mb-8">
          <ProductForm
            key={editing === "new" ? "new" : editing.id}
            product={editing === "new" ? null : editing}
            onSaved={handleSaved}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}
      {loading && (
        <div className="space-y-3.5 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-stone-100/70 border border-stone-200/80 rounded-2xl p-4 flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-xl bg-stone-200/80 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-stone-200/80 rounded-full w-44" />
                <div className="h-3 bg-stone-200/80 rounded-full w-28" />
              </div>
              <div className="h-6 bg-stone-200/80 rounded-full w-20" />
            </div>
          ))}
        </div>
      )}
      <div className="space-y-3.5">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-stone-200/80 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-4 shadow-xs hover:border-stone-300/90 transition-colors"
          >
            <img
              src={getImageUrl(product.imageUrl)}
              alt={product.name}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
              }}
              className="w-16 h-16 rounded-xl object-cover bg-stone-100 border border-stone-200/70 shrink-0"
            />
            <div className="flex-1 min-w-40">
              <p className="font-serif text-lg font-bold tracking-tight text-stone-950 leading-snug">
                {product.name}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400 mt-0.5">
                {product.category.replace("_", " ")}
                {product.roastLevel ? ` · ${product.roastLevel} roast` : ""}
              </p>
            </div>
            <p className="font-serif text-lg font-bold text-amber-800 whitespace-nowrap">
              {formatPrice(product.price)}
            </p>
            <button
              onClick={() => toggleStock(product)}
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                product.inStock
                  ? "bg-emerald-50/90 text-emerald-800 border-emerald-200/90 hover:bg-emerald-100/80"
                  : "bg-rose-50/90 text-rose-800 border-rose-200/90 hover:bg-rose-100/80"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  product.inStock ? "bg-emerald-500" : "bg-rose-500"
                }`}
              />
              {product.inStock ? "In stock" : "Out of stock"}
            </button>
            <div className="flex items-center gap-2 pl-1">
              <button
                onClick={() => setEditing(product)}
                className="px-3.5 py-1.5 rounded-full border border-stone-200/90 text-xs font-semibold text-stone-700 hover:border-amber-500/50 hover:text-amber-800 hover:bg-amber-50/50 transition-all cursor-pointer"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product)}
                className="px-3.5 py-1.5 rounded-full border border-rose-200/80 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-all cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};
