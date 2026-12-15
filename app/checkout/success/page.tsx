import { Suspense } from "react";
import Link from "next/link";
import OrderRef from "@/components/OrderRef";
import ClearCartOnMount from "@/components/ClearCartOnMount";

export const metadata = { title: "Order received" };

export default function Success() {
  return (
    <div className="bg-grid reg relative">
      <ClearCartOnMount />
      <div className="mx-auto max-w-2xl px-6 py-28 text-center text-white">
        <p className="label text-lime">Payment received</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight">Thank you. Your gear is on its way.</h1>
        <p className="mt-5 text-white/70">PayFast will email your receipt. We&rsquo;ll be in touch about shipping.</p>
        <Suspense fallback={null}><OrderRef /></Suspense>
        <Link href="/shop" className="mt-8 ml-0 inline-block rounded-full bg-guava px-7 py-3.5 font-semibold text-ink hover:bg-lime">
          Keep browsing →
        </Link>
      </div>
    </div>
  );
}
