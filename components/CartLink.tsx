"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" className="label rounded-full bg-ink px-5 py-2.5 text-white transition hover:bg-guava hover:text-ink">
      Cart [{count}]
    </Link>
  );
}
