"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" className="label rounded-full border border-white/25 px-4 py-2 transition hover:border-lime hover:text-lime">
      Cart [{count}]
    </Link>
  );
}
