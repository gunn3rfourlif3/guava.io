import { randomUUID } from "node:crypto";
import { payfastConfig, sign } from "@/lib/payfast";
import { priceCart, type CartLine } from "@/lib/pricing";
import { createOrder } from "@/lib/orders";
import { parseCheckout } from "@/lib/checkout-schema";

export async function POST(req: Request) {
  let lines: CartLine[];
  let body: unknown;
  try {
    body = await req.json();
    const l = (body as { lines?: unknown })?.lines;
    lines = Array.isArray(l) ? l : [];
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const cart = priceCart(lines);
  if (cart.items.length === 0) return Response.json({ error: "Cart is empty" }, { status: 400 });

  const details = parseCheckout(body);
  if (!details.ok) return Response.json({ error: details.error }, { status: 400 });
  const { customer, address } = details;

  const cfg = payfastConfig();
  const orderId = randomUUID();
  await createOrder({
    id: orderId,
    createdAt: new Date().toISOString(),
    status: "pending",
    items: cart.items.map((i) => ({ slug: i.product.slug, name: i.product.name, qty: i.qty, unitPrice: i.product.price as number })),
    subtotal: cart.subtotal,
    shipping: cart.shipping,
    total: cart.total,
    customer,
    address,
  });

  const itemName = `Guavaa.io order (${cart.items.reduce((n, i) => n + i.qty, 0)} items)`;
  const description = cart.items.map((i) => `${i.qty} x ${i.product.name}`).join(", ").slice(0, 255);

  // Order matters: this is the order PayFast expects when it recomputes the signature.
  const fields: [string, string][] = [
    ["merchant_id", cfg.merchantId],
    ["merchant_key", cfg.merchantKey],
    ["return_url", `${cfg.siteUrl}/checkout/success?order=${orderId}`],
    ["cancel_url", `${cfg.siteUrl}/checkout/cancelled`],
    ["notify_url", `${cfg.siteUrl}/api/payfast/notify`],
    ["name_first", customer.firstName],
    ["name_last", customer.lastName],
    ["email_address", customer.email],
    ["cell_number", customer.phone],
    ["m_payment_id", orderId],
    ["amount", cart.total.toFixed(2)],
    ["item_name", itemName],
    ["item_description", description],
  ];
  fields.push(["signature", sign(fields, cfg.passphrase)]);

  return Response.json({ action: cfg.action, fields, live: cfg.live });
}
