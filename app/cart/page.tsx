"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import DeviceArt from "@/components/DeviceArt";
import { useCart } from "@/components/CartProvider";
import { formatPrice, getProduct } from "@/lib/products";
import { SHIPPING_FLAT } from "@/lib/pricing";
import { provinces } from "@/lib/checkout-schema";

const field = "mt-1 w-full rounded-xl border border-haze bg-white px-3 py-2.5";

export default function CartPage() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function checkout(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "");
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: Object.entries(lines).map(([slug, qty]) => ({ slug, qty })),
          customer: { firstName: v("firstName"), lastName: v("lastName"), email: v("email"), phone: v("phone") },
          address: { line1: v("line1"), line2: v("line2"), suburb: v("suburb"), city: v("city"), province: v("province"), postalCode: v("postalCode") },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Checkout failed");
      // PayFast takes a form POST, so build and submit one.
      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.action;
      for (const [name, value] of data.fields as [string, string][]) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      }
      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  const items = Object.entries(lines).flatMap(([slug, qty]) => {
    const product = getProduct(slug);
    return product && product.price !== null ? [{ product: { ...product, price: product.price }, qty }] : [];
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <p className="label text-guava-deep">Your cart</p>
      <h1 className="mt-2 text-5xl font-bold tracking-tight">Cart</h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-mist p-12 text-center">
          <p className="text-xl font-semibold">Nothing here yet.</p>
          <p className="mt-2 text-steel">The shelves are stocked, though.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-guava hover:text-ink">
            Browse devices →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_320px]">
          <div>
            <ul className="divide-y divide-haze border-y border-haze">
              {items.map(({ product, qty }) => (
                <li key={product.slug} className="flex items-center gap-5 py-5">
                  <Link href={`/shop/${product.slug}`} className="shrink-0 rounded-2xl bg-mist p-2">
                    <DeviceArt kind={product.art} className="h-20 w-20" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{product.name}</p>
                    <p className="font-mono text-sm text-steel">{formatPrice(product.price)}</p>
                    <button type="button" onClick={() => remove(product.slug)} className="label mt-2 text-steel hover:text-guava-deep">Remove</button>
                  </div>
                  <div className="flex items-center gap-3 font-mono">
                    <button type="button" aria-label="Decrease" onClick={() => setQty(product.slug, qty - 1)} className="h-8 w-8 rounded-full border border-haze hover:border-guava">−</button>
                    <span className="w-5 text-center">{qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => setQty(product.slug, qty + 1)} className="h-8 w-8 rounded-full border border-haze hover:border-guava">+</button>
                  </div>
                  <p className="w-28 text-right font-mono">{formatPrice(product.price * qty)}</p>
                </li>
              ))}
            </ul>

            <form id="checkout-form" onSubmit={checkout} className="mt-10">
              <h2 className="text-2xl font-semibold tracking-tight">Delivery details</h2>
              <p className="mt-1 text-sm text-steel">We deliver within South Africa.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="label text-steel">First name<input name="firstName" required maxLength={60} autoComplete="given-name" className={field} /></label>
                <label className="label text-steel">Last name<input name="lastName" required maxLength={60} autoComplete="family-name" className={field} /></label>
                <label className="label text-steel">Email<input name="email" type="email" required maxLength={120} autoComplete="email" className={field} /></label>
                <label className="label text-steel">Mobile number<input name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="082 123 4567" className={field} /></label>
                <label className="label text-steel sm:col-span-2">Street address<input name="line1" required maxLength={120} autoComplete="address-line1" className={field} /></label>
                <label className="label text-steel sm:col-span-2">Apartment, complex or unit (optional)<input name="line2" maxLength={120} autoComplete="address-line2" className={field} /></label>
                <label className="label text-steel">Suburb<input name="suburb" required maxLength={80} autoComplete="address-level3" className={field} /></label>
                <label className="label text-steel">City<input name="city" required maxLength={80} autoComplete="address-level2" className={field} /></label>
                <label className="label text-steel">Province
                  <select name="province" required defaultValue="" autoComplete="address-level1" className={field}>
                    <option value="" disabled>Choose…</option>
                    {provinces.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </label>
                <label className="label text-steel">Postal code<input name="postalCode" required inputMode="numeric" pattern="\d{4}" maxLength={4} autoComplete="postal-code" className={field} /></label>
              </div>
              <p className="mt-4 text-xs text-steel">
                We use these details to deliver and support your order. See our <Link href="/privacy" className="underline hover:text-guava-deep">privacy notice</Link>.
              </p>
            </form>
          </div>

          <aside className="bg-grid h-fit rounded-3xl p-6 text-white">
            <p className="label text-lime">Summary</p>
            <div className="mt-5 flex justify-between">
              <span className="text-white/70">Subtotal</span>
              <span className="font-mono">{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-white/70">Shipping</span>
              <span className="font-mono">{formatPrice(SHIPPING_FLAT)}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-white/15 pt-4 text-lg font-semibold">
              <span>Total</span>
              <span className="font-mono">{formatPrice(subtotal + SHIPPING_FLAT)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={busy}
              className="mt-6 w-full rounded-full bg-guava py-3.5 font-semibold text-ink transition hover:bg-lime disabled:opacity-60"
            >
              {busy ? "Redirecting to PayFast…" : "Pay with PayFast"}
            </button>
            {error && <p role="alert" className="mt-3 text-sm text-guava">{error}</p>}
            <p className="mt-3 text-xs text-white/55">Secure payment by PayFast. Prices in ZAR.</p>
            <button type="button" onClick={clear} className="label mt-4 w-full text-white/50 hover:text-guava">Clear cart</button>
          </aside>
        </div>
      )}
    </div>
  );
}
