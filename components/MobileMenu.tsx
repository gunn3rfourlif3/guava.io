"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const params = useSearchParams();

  // close after navigating
  useEffect(() => setOpen(false), [pathname, params]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="label flex items-center gap-2 rounded-full border border-haze px-3 py-2 text-ink"
      >
        <span className="flex w-4 flex-col gap-[3px]" aria-hidden>
          <span className={`h-px bg-ink transition ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`h-px bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px bg-ink transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
        Menu
      </button>
      {open && (
        <nav id="mobile-menu" className="absolute inset-x-0 top-16 border-b border-haze bg-paper px-6 py-4 shadow-lg">
          {items.map((n) => (
            <Link key={n.label} href={n.href} className="label block py-3 text-ink hover:text-guava-deep">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
