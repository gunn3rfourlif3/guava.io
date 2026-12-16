import Link from "next/link";
import ProductImage from "./ProductImage";
import { priceLabel, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-mist p-5 transition hover:-translate-y-1 hover:shadow-xl"
    >
      {product.badge && (
        <span className="label absolute left-5 top-5 z-10 rounded-full bg-ink px-3 py-1 text-lime">{product.badge}</span>
      )}
      <ProductImage product={product} sizes="(min-width: 1024px) 360px, 90vw" className="mx-auto h-56 w-56 transition group-hover:scale-105" />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {product.callouts.slice(0, 2).map((c) => (
          <span key={c.title} className="label rounded-full border border-haze bg-white px-2.5 py-1 text-[10px] text-steel">{c.title}</span>
        ))}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="label text-steel">{product.brand} · {product.category}</p>
          <h3 className="mt-1 text-lg font-semibold leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-steel">{product.tagline}</p>
        </div>
        <p className={`shrink-0 text-right font-mono text-sm ${product.price === null ? "text-steel" : "font-medium"}`}>{priceLabel(product.price)}</p>
      </div>
    </Link>
  );
}
