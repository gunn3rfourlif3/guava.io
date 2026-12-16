import Link from "next/link";
import HeroShowcase from "@/components/HeroShowcase";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <HeroShowcase products={products.filter((p) => p.featured).slice(0, 3)} />

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c}
              href={`/shop?cat=${c}`}
              className="group flex items-center justify-between rounded-2xl border border-haze bg-white px-6 py-5 transition hover:border-guava"
            >
              <span>
                <span className="label text-steel">0{i + 1}</span>
                <span className="mt-1 block text-xl font-semibold">{c}</span>
              </span>
              <span className="text-2xl transition group-hover:translate-x-1 group-hover:text-guava">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED — light lab */}
      <section className="bg-mist/60 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="label text-guava-deep">Featured</p>
              <h2 className="mt-2 text-4xl font-bold tracking-tight">Fresh from the bench</h2>
            </div>
            <Link href="/shop" className="label hidden text-steel hover:text-guava-deep sm:block">View all →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="bg-grid relative text-white">
        <div className="mx-auto grid max-w-7xl gap-px px-6 py-16 md:grid-cols-3">
          {[
            ["Specs you can check", "Every listing links to its source, so you can verify before you buy."],
            ["Curated, not crowded", "A short list of hardware worth owning, not a warehouse of everything."],
            ["Local support", "Johannesburg-based, with clear warranty and returns terms."],
          ].map(([t, d]) => (
            <div key={t} className="border-l border-white/15 px-6 py-4">
              <p className="label text-lime">{t}</p>
              <p className="mt-3 text-white/75">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
