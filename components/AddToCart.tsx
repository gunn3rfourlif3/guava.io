"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug }: { slug: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <button
        onClick={() => {
          add(slug);
          setAdded(true);
        }}
        className="rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-guava hover:text-ink"
      >
        {added ? "Added ✓ Add another" : "Add to cart"}
      </button>
      {added && (
        <Link href="/cart" className="label text-guava-deep hover:underline">
          View cart →
        </Link>
      )}
    </div>
  );
}
