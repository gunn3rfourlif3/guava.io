import Link from "next/link";
import { categories } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-2xl font-bold text-white">guavaa<span className="text-guava">.io</span></p>
          <p className="mt-3 max-w-sm text-sm">
            Retro-modern-futuristic hardware: pocket workstations, maker boards, audiophile gear and rugged phones, curated in Johannesburg.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="label text-white">Shop</p>
          <Link href="/shop" className="block hover:text-lime">All devices</Link>
          {categories.map((c) => (
            <Link key={c} href={`/shop?cat=${encodeURIComponent(c)}`} className="block hover:text-lime">{c}</Link>
          ))}
        </div>
        <div className="space-y-2 text-sm">
          <p className="label text-white">Support</p>
          <Link href="/delivery" className="block hover:text-lime">Delivery</Link>
          <Link href="/warranty-returns" className="block hover:text-lime">Warranty &amp; returns</Link>
          <Link href="/contact" className="block hover:text-lime">Contact</Link>
          <Link href="/privacy" className="block hover:text-lime">Privacy notice</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center">
        <p className="label text-white/55">© 2026 Guavaa.io — Johannesburg</p>
      </div>
    </footer>
  );
}
