import Link from "next/link";

export const metadata = { title: "Checkout cancelled — Guava.io" };

export default function Cancelled() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 text-center">
      <p className="label text-guava-deep">Checkout cancelled</p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight">No charge made.</h1>
      <p className="mt-5 text-steel">Your cart is still saved if you want to pick up where you left off.</p>
      <Link href="/cart" className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-guava hover:text-ink">
        Back to cart →
      </Link>
    </div>
  );
}
