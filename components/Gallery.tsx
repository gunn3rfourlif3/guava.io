"use client";

import { useState } from "react";
import ProductImage from "./ProductImage";
import type { Product } from "@/lib/products";

export default function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const n = product.images?.length ?? 0;
  return (
    <div className="bg-grid reg relative rounded-3xl p-8">
      <div className="grid place-items-center">
        <ProductImage product={product} index={i} sizes="(min-width: 768px) 480px, 90vw" priority className="h-80 w-80 md:h-96 md:w-96" />
      </div>
      {n > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {product.images!.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Show view ${k + 1}`}
              aria-pressed={i === k}
              className={`h-2.5 w-8 rounded-full ${i === k ? "bg-lime" : "bg-white/30"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
