import { payfastConfig, sign } from "@/lib/payfast";
import { getOrder, updateOrder, type OrderStatus } from "@/lib/orders";

/**
 * PayFast ITN. Checks, in order: signature, order exists, amount matches what we stored,
 * PayFast's own server-side validation. Only then does it change order state. Idempotent.
 */
export async function POST(req: Request) {
  const cfg = payfastConfig();
  const raw = await req.text();
  const pairs = [...new URLSearchParams(raw).entries()];
  const received = pairs.find(([k]) => k === "signature")?.[1];
  const fields = pairs.filter(([k]) => k !== "signature");

  if (!received || sign(fields, cfg.passphrase) !== received) {
    return new Response("Invalid signature", { status: 400 });
  }

  const data = Object.fromEntries(fields);
  const order = await getOrder(data.m_payment_id ?? "");
  if (!order) return new Response("Unknown order", { status: 400 });

  if (Math.abs(parseFloat(data.amount_gross ?? "") - order.total) > 0.009) {
    console.error("[payfast] amount mismatch", order.id, data.amount_gross, order.total);
    return new Response("Amount mismatch", { status: 400 });
  }

  // Server-to-server confirmation with PayFast. The skip flag only works in sandbox + non-production.
  const canSkip = !cfg.live && process.env.NODE_ENV !== "production" && process.env.PAYFAST_SKIP_VALIDATE === "1";
  if (!canSkip) {
    const base = cfg.live ? "https://www.payfast.co.za" : "https://sandbox.payfast.co.za";
    const res = await fetch(`${base}/eng/query/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: raw,
    });
    if ((await res.text()).trim() !== "VALID") return new Response("PayFast validation failed", { status: 400 });
  }

  const map: Record<string, OrderStatus> = { COMPLETE: "paid", FAILED: "failed", CANCELLED: "cancelled" };
  const next = map[data.payment_status ?? ""];
  if (next && order.status !== "paid") {
    await updateOrder(order.id, {
      status: next,
      payfastPaymentId: data.pf_payment_id,
      ...(next === "paid" ? { paidAt: new Date().toISOString() } : {}),
    });
  }
  return new Response("OK", { status: 200 });
}
