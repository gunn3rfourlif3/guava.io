import Link from "next/link";
import CartLink from "./CartLink";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?cat=Audio", label: "Audio" },
  { href: "/shop?cat=Security", label: "Security" },
  { href: "/shop?cat=Computing", label: "Computing" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-guava text-ink">
            <span className="h-2.5 w-2.5 rounded-full bg-lime" />
          </span>
          <span>guava<span className="text-guava">.io</span></span>
        </Link>
        <nav className="hidden gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className="label text-white/70 transition hover:text-lime">
              {n.label}
            </Link>
          ))}
        </nav>
        <CartLink />
      </div>
    </header>
  );
}
