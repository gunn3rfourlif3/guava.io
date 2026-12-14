import { randomUUID } from "node:crypto";
import { payfastConfig, sign } from "@/lib/payfast";
import { priceCart, type CartLine } from "@/lib/pricing";

export async function POST(req: Request) {
  let lines: CartLine[];
  try {
    const body = await req.json();
    lines = Array.isArray(body?.lines) ? body.lines : [];
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const cart = priceCart(lines);
  if (cart.items.length === 0) return Response.json({ error: "Cart is empty" }, { status: 400 });

  const cfg = payfastConfig();
  const orderId = randomUUID();
  const itemName = `Guava.io order (${cart.items.reduce((n, i) => n + i.qty, 0)} items)`;
  const description = cart.items.map((i) => `${i.qty} x ${i.product.name}`).join(", ").slice(0, 255);

  // Order matters: this is the order PayFast expects when it recomputes the signature.
  const fields: [string, string][] = [
    ["merchant_id", cfg.merchantId],
    ["merchant_key", cfg.merchantKey],
    ["return_url", `${cfg.siteUrl}/checkout/success`],
    ["cancel_url", `${cfg.siteUrl}/checkout/cancelled`],
    ["notify_url", `${cfg.siteUrl}/api/payfast/notify`],
    ["m_payment_id", orderId],
    ["amount", cart.total.toFixed(2)],
    ["item_name", itemName],
    ["item_description", description],
  ];
  fields.push(["signature", sign(fields, cfg.passphrase)]);

  return Response.json({ action: cfg.action, fields, live: cfg.live });
}
