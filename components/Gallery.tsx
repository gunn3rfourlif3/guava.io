"use client";

import { useState } from "react";
import ProductShowcase from "./ProductShowcase";
import type { Product } from "@/lib/products";

export default function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const n = product.images?.length ?? 0;
  return (
    <div className="rounded-3xl bg-gradient-to-br from-mist to-paper p-4 sm:p-8">
      <ProductShowcase product={product} index={i} priority />
      {n > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {product.images!.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Show view ${k + 1}`} aria-pressed={i === k} className={`h-2.5 w-8 rounded-full ${i === k ? "bg-ink" : "bg-haze"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
