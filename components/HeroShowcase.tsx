"use client";

import { useState } from "react";
import Link from "next/link";
import ProductShowcase from "./ProductShowcase";
import type { Product } from "@/lib/products";

export default function HeroShowcase({ products }: { products: Product[] }) {
  const [i, setI] = useState(0);
  const p = products[i];

  return (
    <section className="bg-gradient-to-b from-paper to-mist/70">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-10 md:pt-14">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.05fr]">
          <div className="flex gap-6">
            {/* numbered indicator */}
            <div className="hidden flex-col items-center gap-2 pt-2 md:flex" role="group" aria-label="Choose featured device">
              {products.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Show featured device ${k + 1}`}
                  aria-pressed={i === k}
                  className={`grid h-6 w-6 place-items-center rounded-full border text-[11px] font-mono transition ${i === k ? "border-ink bg-ink text-white" : "border-ink/40 text-ink hover:border-guava"}`}
                >
                  {k + 1}
                </button>
              ))}
              <span className="mt-2 h-24 w-px bg-gradient-to-b from-haze to-ink" />
              <span className="label text-ink">0{i + 1}</span>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-haze/60 text-xl font-bold text-ink" aria-hidden>*</span>
                <div>
                  <p className="font-semibold leading-tight">{p.badge ?? "Featured"}</p>
                  <p className="text-sm text-steel">{p.brand} · {p.category}</p>
                </div>
              </div>
              <h1 className="mt-8 text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl">Discover the {p.name}</h1>
              <p className="mt-6 max-w-md text-lg text-steel">{p.tagline} {p.description.split(". ")[0]}.</p>
              <Link
                href={`/shop/${p.slug}`}
                className="mt-8 inline-flex items-center gap-10 rounded-full border border-ink px-7 py-3.5 font-semibold transition hover:bg-ink hover:text-white"
              >
                View device <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center gap-2 md:hidden" role="group" aria-label="Choose featured device">
            {products.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Show featured device ${k + 1}`} aria-pressed={i === k} className={`h-2.5 w-8 rounded-full ${i === k ? "bg-ink" : "bg-haze"}`} />
            ))}
          </div>

          <ProductShowcase key={p.slug} product={p} priority className="mx-auto max-w-[560px]" />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {p.features.map((f) => (
            <div key={f.title} className="flex items-center justify-between gap-6 rounded-3xl bg-mist p-6">
              <div className="flex items-center gap-5">
                <span className="hidden h-16 w-16 shrink-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,#c1cae0_45%,#ff5c8a_100%)] shadow-inner sm:block" aria-hidden />
                <div>
                  <h2 className="text-2xl font-medium tracking-tight">{f.title}</h2>
                  <p className="mt-1 max-w-sm text-sm text-steel">{f.text}</p>
                </div>
              </div>
              <Link href={`/shop/${p.slug}`} aria-label={`${f.title}: view ${p.name}`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-guava hover:text-ink">
                ↗
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
