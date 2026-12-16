"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categories, products, type Category } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function ShopGrid() {
  // The category lives in the URL, so header/footer menu links and the filter buttons stay in sync.
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("cat");
  const cat: Category | "All" = (categories.find((c) => c === q) as Category | undefined) ?? "All";
  const setCat = (c: Category | "All") =>
    router.replace(c === "All" ? pathname : `${pathname}?cat=${encodeURIComponent(c)}`, { scroll: false });
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const out = products.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (!needle || `${p.name} ${p.brand} ${p.tagline} ${p.category} ${p.description}`.toLowerCase().includes(needle)),
    );
    const key = (n: number | null, dir: 1 | -1) => (n === null ? Infinity : n * dir);
    if (sort === "price-asc") out.sort((a, b) => key(a.price, 1) - key(b.price, 1));
    if (sort === "price-desc") out.sort((a, b) => key(a.price, -1) - key(b.price, -1));
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [cat, query, sort]);

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`label rounded-full border px-4 py-2 transition ${
                cat === c ? "border-ink bg-ink text-lime" : "border-haze bg-white text-steel hover:border-guava"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap gap-3">
          <label className="sr-only" htmlFor="shop-search">Search devices</label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search devices"
            className="w-48 rounded-full border border-haze bg-white px-4 py-2 text-sm"
          />
          <label className="sr-only" htmlFor="shop-sort">Sort by</label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full border border-haze bg-white px-4 py-2 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      <p className="label mt-6 text-steel" aria-live="polite">{list.length} {list.length === 1 ? "device" : "devices"}</p>

      {list.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-mist p-12 text-center">
          <p className="text-xl font-semibold">No devices match.</p>
          <button onClick={() => { setQuery(""); setCat("All"); }} className="label mt-4 text-guava-deep hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
