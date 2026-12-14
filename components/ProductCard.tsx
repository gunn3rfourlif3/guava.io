import Link from "next/link";
import DeviceArt from "./DeviceArt";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-mist p-5 transition hover:-translate-y-1 hover:shadow-xl"
    >
      {product.badge && (
        <span className="label absolute left-5 top-5 z-10 rounded-full bg-ink px-3 py-1 text-lime">{product.badge}</span>
      )}
      <DeviceArt kind={product.art} className="mx-auto h-56 w-56 transition group-hover:scale-105" />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="label text-steel">{product.category}</p>
          <h3 className="mt-1 text-lg font-semibold leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-steel">{product.tagline}</p>
        </div>
        <p className="font-mono text-sm font-medium">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
