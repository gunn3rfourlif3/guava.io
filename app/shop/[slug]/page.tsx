import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeviceArt from "@/components/DeviceArt";
import AddToCart from "@/components/AddToCart";
import { formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} — Guava.io` : "Not found" };
}

export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-[70vh] max-w-7xl px-6 py-12" aria-busy="true" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/shop/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link href="/shop" className="label text-steel hover:text-guava-deep">← All devices</Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div className="bg-grid reg relative grid place-items-center rounded-3xl p-10">
          <DeviceArt kind={p.art} tone="light" className="h-80 w-80" />
        </div>
        <div>
          <p className="label text-guava-deep">{p.category}</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight">{p.name}</h1>
          <p className="mt-3 text-xl text-steel">{p.tagline}</p>
          <p className="mt-6 font-mono text-3xl">{formatPrice(p.price)}</p>
          <p className="mt-6 max-w-lg text-steel">{p.description}</p>
          <AddToCart slug={p.slug} />
          <dl className="mt-10 divide-y divide-haze border-y border-haze">
            {p.specs.map(([k, v]) => (
              <div key={k} className="flex justify-between py-3">
                <dt className="label text-steel">{k}</dt>
                <dd className="font-mono text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
