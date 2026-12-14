import { Suspense } from "react";
import ShopGrid from "@/components/ShopGrid";

export const metadata = { title: "Shop — Guava.io" };

export default function Shop() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <p className="label text-guava-deep">Catalogue</p>
      <h1 className="mt-2 text-5xl font-bold tracking-tight">All devices</h1>
      <Suspense fallback={<div className="mt-8 h-96" />}>
        <ShopGrid />
      </Suspense>
    </div>
  );
}
