import { payfastConfig, sign } from "@/lib/payfast";

/**
 * PayFast ITN (instant transaction notification).
 * Verifies the signature, then logs. TODO: persist orders and compare `amount_gross`
 * to the stored order total, and validate with PayFast's /eng/query/validate endpoint,
 * before marking anything paid or shipping stock.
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
  console.log("[payfast] ITN", data.m_payment_id, data.payment_status, data.amount_gross);
  return new Response("OK", { status: 200 });
}
