import { useState } from "react";
import { http } from "../../../lib/http";
import { getImageUrl, FALLBACK_IMAGE } from "../../../lib/api";
import type { Product } from "../../../types/types";

type FormState = {
  name: string;
  description: string;
  price: string;
  category: Product["category"];
  roastLevel: "" | "light" | "medium" | "dark";
  imageUrl: string;
  inStock: boolean;
};

type Props = {
  product: Product | null;
  onSaved: (product: Product) => void;
  onCancel: () => void;
};

const inputClass =
  "w-full bg-stone-50/70 border border-stone-200/90 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all";

const labelClass =
  "block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2";

export const ProductForm = ({ product, onSaved, onCancel }: Props) => {
  const [form, setForm] = useState<FormState>({
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product ? (product.price / 100).toFixed(2) : "",
    category: product?.category ?? "coffee_beans",
    roastLevel: product?.roastLevel ?? "",
    imageUrl: product?.imageUrl ?? "",
    inStock: product?.inStock ?? true,
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cents = Math.round(parseFloat(form.price) * 100);
    if (!Number.isFinite(cents) || cents < 1) {
      setError("Enter a valid price");
      return;
    }
    const payload = {
      name: form.name,
      description: form.description,
      price: cents,
      category: form.category,
      roastLevel:
        form.category === "coffee_beans" && form.roastLevel
          ? form.roastLevel
          : null,
      imageUrl: form.imageUrl,
      inStock: form.inStock,
    };
    setSaving(true);
    try {
      const saved = product
        ? await http<Product>(`/api/products/${product.id}`, {
            method: "PATCH",
            body: JSON.stringify(payload),
          })
        : await http<Product>("/api/products", {
            method: "POST",
            body: JSON.stringify(payload),
          });
      onSaved(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5"
    >
      <div className="pb-3 border-b border-stone-100">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-1">
          Catalog Editor
        </span>
        <h2 className="font-serif text-2xl font-bold tracking-tight text-stone-950">
          {product ? `Edit: ${product.name}` : "New product"}
        </h2>
      </div>
      {error && (
        <div className="bg-rose-50/90 border border-rose-200 text-rose-900 px-4 py-3 rounded-2xl text-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-0.5">
            Validation Error
          </p>
          <p>{error}</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="p-name" className={labelClass}>
            Name
          </label>
          <input
            id="p-name"
            required
            minLength={2}
            placeholder="Ethiopia Yirgacheffe"
            className={inputClass}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="p-price" className={labelClass}>
            Price ($)
          </label>
          <input
            id="p-price"
            type="number"
            step="0.01"
            min="0.01"
            required
            placeholder="18.50"
            className={inputClass}
            value={form.price}
            onChange={(e) => set("price", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="p-category" className={labelClass}>
            Category
          </label>
          <select
            id="p-category"
            className={`${inputClass} cursor-pointer`}
            value={form.category}
            onChange={(e) =>
              set("category", e.target.value as FormState["category"])
            }
          >
            <option value="coffee_beans">Coffee beans</option>
            <option value="accessories">Accessories</option>
            <option value="equipment">Equipment</option>
          </select>
        </div>
        {form.category === "coffee_beans" && (
          <div>
            <label htmlFor="p-roast" className={labelClass}>
              Roast level
            </label>
            <select
              id="p-roast"
              className={`${inputClass} cursor-pointer`}
              value={form.roastLevel}
              onChange={(e) =>
                set("roastLevel", e.target.value as FormState["roastLevel"])
              }
            >
              <option value="">Not set</option>
              <option value="light">Light</option>
              <option value="medium">Medium</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        )}
      </div>
      <div>
        <label htmlFor="p-desc" className={labelClass}>
          Description
        </label>
        <textarea
          id="p-desc"
          required
          minLength={10}
          rows={3}
          placeholder="Bergamot, jasmine, and white peach notes..."
          className={inputClass}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        <div className="flex-1 w-full">
          <label htmlFor="p-image" className={labelClass}>
            Image URL
          </label>
          <input
            id="p-image"
            type="url"
            required
            placeholder="https://..."
            className={inputClass}
            value={form.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
          />
        </div>
        <img
          src={getImageUrl(form.imageUrl)}
          alt="Preview"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
          }}
          className="w-24 h-24 rounded-2xl object-cover bg-stone-100 border border-stone-200/80 shrink-0"
        />
      </div>
      <label className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-700 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={form.inStock}
          onChange={(e) => set("inStock", e.target.checked)}
          className="w-4 h-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500/30 cursor-pointer"
        />
        <span>In stock</span>
      </label>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 px-6 py-2.5 rounded-full font-semibold text-sm shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 rounded-full border border-stone-200/90 text-stone-700 hover:border-stone-900 hover:bg-stone-900 hover:text-amber-300 text-sm font-semibold transition-all duration-200 cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
