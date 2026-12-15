import Link from "next/link";
import DeviceArt from "@/components/DeviceArt";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

const callouts = [
  { text: "Core Ultra · up to 64 GB", cls: "left-0 top-10" },
  { text: "Thunderbolt 4 / USB4", cls: "right-0 top-1/3" },
  { text: "435 g aluminium unibody", cls: "bottom-10 left-6" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 3);
  return (
    <>
      {/* HERO — dark vault */}
      <section className="bg-grid reg relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="label text-lime">// Hardware store · est. 2026</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
              Tomorrow&rsquo;s hardware,
              <br />
              <span className="text-guava">yesterday&rsquo;s soul.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/70">
              Pocket workstations, maker boards, audiophile DACs and rugged phones: gadgets with the swagger of the future we were promised in 1985.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="rounded-full bg-guava px-7 py-3.5 font-semibold text-ink transition hover:bg-lime">
                Shop devices →
              </Link>
              <Link href="/shop/khadas-mind-2" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold transition hover:border-lime hover:text-lime">
                This week&rsquo;s drop
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-full bg-guava/20 blur-3xl" />
            <DeviceArt kind="minipc" tone="light" className="relative h-full w-full drop-shadow-2xl" />
            {callouts.map((c) => (
              <span key={c.text} className={`glass label absolute rounded-xl px-3 py-2 text-ink ${c.cls}`}>
                {c.text}
              </span>
            ))}
          </div>
        </div>
      </section>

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
