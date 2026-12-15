import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="bg-grid reg relative">
      <div className="mx-auto max-w-2xl px-6 py-32 text-center text-white">
        <p className="label text-lime">Error 404</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight">Signal lost.</h1>
        <p className="mt-5 text-white/70">That page isn&rsquo;t in the catalogue. It may have moved or never existed.</p>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-guava px-7 py-3.5 font-semibold text-ink hover:bg-lime">
          Back to the shop →
        </Link>
      </div>
    </div>
  );
}
