import Link from "next/link";
import CartLink from "./CartLink";
import { categories } from "@/lib/products";

const nav = [
  { href: "/shop", label: "Shop" },
  ...categories.map((c) => ({ href: `/shop?cat=${encodeURIComponent(c)}`, label: c })),
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-haze/60 bg-paper/85 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-guava text-ink">
            <span className="h-2.5 w-2.5 rounded-full bg-lime" />
          </span>
          <span>guavaa<span className="text-guava">.io</span></span>
        </Link>
        <nav className="hidden gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className="label text-steel transition hover:text-guava-deep">
              {n.label}
            </Link>
          ))}
        </nav>
        <CartLink />
      </div>
    </header>
  );
}
