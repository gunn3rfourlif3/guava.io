import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import AddToCart from "@/components/AddToCart";
import { getProduct, priceLabel, products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: `${p.tagline} ${p.description}`,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: p.name, description: p.tagline, url: `/shop/${p.slug}` },
  };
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    category: p.category,
    ...(p.images?.length ? { image: p.images.map((i) => `${siteUrl}${i}`) } : {}),
    brand: { "@type": "Brand", name: p.brand },
    ...(p.price !== null
      ? { offers: { "@type": "Offer", url: `${siteUrl}/shop/${p.slug}`, priceCurrency: "ZAR", price: p.price.toFixed(2), availability: "https://schema.org/InStock" } }
      : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/shop" className="label text-steel hover:text-guava-deep">← All devices</Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <Gallery product={p} />
        <div>
          <p className="label text-guava-deep">{p.brand} · {p.category}</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight">{p.name}</h1>
          <p className="mt-3 text-xl text-steel">{p.tagline}</p>
          <p className={`mt-6 font-mono ${p.price === null ? "text-2xl text-steel" : "text-3xl"}`}>{priceLabel(p.price)}</p>
          <p className="mt-6 max-w-lg text-steel">{p.description}</p>
          <AddToCart slug={p.slug} available={p.price !== null} />
          <ul className="label mt-8 flex flex-wrap gap-x-6 gap-y-2 text-steel">
            <li><Link href="/delivery" className="hover:text-guava-deep">Delivery</Link></li>
            <li><Link href="/warranty-returns" className="hover:text-guava-deep">7-day cooling-off</Link></li>
            <li><Link href="/warranty-returns" className="hover:text-guava-deep">6-month warranty</Link></li>
          </ul>
          <dl className="mt-10 divide-y divide-haze border-y border-haze">
            {p.specs.map(([k, v]) => (
              <div key={k} className="flex justify-between py-3">
                <dt className="label text-steel">{k}</dt>
                <dd className="font-mono text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-steel">
            Specifications from{" "}
            <a href={p.specSource} target="_blank" rel="noopener noreferrer" className="underline hover:text-guava-deep">{new URL(p.specSource).hostname.replace("www.", "")}</a>
            ; final specs may vary by configuration.
          </p>
        </div>
      </div>
    </div>
  );
}
