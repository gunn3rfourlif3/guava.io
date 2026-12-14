"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categories, products, type Category } from "@/lib/products";

export default function ShopGrid() {
  const q = useSearchParams().get("cat");
  const initial = categories.find((c) => c === q) as Category | undefined;
  const [cat, setCat] = useState<Category | "All">(initial ?? "All");
  const list = cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`label rounded-full border px-4 py-2 transition ${
              cat === c ? "border-ink bg-ink text-lime" : "border-haze bg-white text-steel hover:border-guava"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
