"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug, available = true }: { slug: string; available?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  if (!available) {
    return (
      <div className="mt-8">
        <button disabled className="cursor-not-allowed rounded-full bg-haze px-8 py-4 font-semibold text-steel">Price coming soon</button>
        <p className="mt-3 text-sm text-steel">Not yet on sale. Check back shortly.</p>
      </div>
    );
  }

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
