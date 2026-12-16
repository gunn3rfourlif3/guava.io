"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/products";
import type { Order } from "@/lib/orders";

export default function AdminOrders() {
  const [token, setToken] = useState("");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    const res = await fetch("/api/admin/orders", { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      setOrders(null);
      setError(res.status === 401 ? "Wrong token, or ADMIN_TOKEN is not set on the server." : "Could not load orders.");
      return;
    }
    setOrders((await res.json()).orders);
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <meta name="robots" content="noindex" />
      <p className="label text-guava-deep">Admin</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Orders</h1>
      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="mt-6 flex gap-3">
        <label className="sr-only" htmlFor="tok">Admin token</label>
        <input id="tok" type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Admin token" className="w-72 rounded-full border border-haze bg-white px-4 py-2" />
        <button className="rounded-full bg-ink px-6 py-2 font-semibold text-white hover:bg-guava hover:text-ink">Load</button>
      </form>
      {error && <p className="mt-4 text-guava-deep">{error}</p>}
      {orders && (
        <table className="mt-8 w-full text-left text-sm">
          <thead className="label text-steel">
            <tr><th className="py-2">Placed</th><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody className="divide-y divide-haze">
            {orders.length === 0 && <tr><td colSpan={6} className="py-6 text-steel">No orders yet.</td></tr>}
            {orders.map((o) => (
              <tr key={o.id} className="align-top">
                <td className="py-3 font-mono">{new Date(o.createdAt).toLocaleString("en-ZA")}</td>
                <td className="font-mono">{o.id.slice(0, 8)}</td>
                <td className="pr-4">
                  {o.customer.firstName} {o.customer.lastName}
                  <br /><span className="text-steel">{o.customer.email} · {o.customer.phone}</span>
                  <br /><span className="text-steel">{[o.address.line1, o.address.line2, o.address.suburb, o.address.city, o.address.province, o.address.postalCode].filter(Boolean).join(", ")}</span>
                </td>
                <td>{o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</td>
                <td className="font-mono">{formatPrice(o.total)}</td>
                <td><span className={`label rounded-full px-3 py-1 ${o.status === "paid" ? "bg-lime text-ink" : "bg-mist text-steel"}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
