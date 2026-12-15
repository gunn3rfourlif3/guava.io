"use client";

import { useSearchParams } from "next/navigation";

export default function OrderRef() {
  const id = useSearchParams().get("order");
  if (!id) return null;
  return <p className="label mt-6 text-white/60">Order ref {id.slice(0, 8).toUpperCase()}</p>;
}
