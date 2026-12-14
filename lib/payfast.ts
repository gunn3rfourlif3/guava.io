import { createHash } from "node:crypto";

const SANDBOX = { merchantId: "10000100", merchantKey: "46f0cd694581a" }; // PayFast's published sandbox test merchant

export function payfastConfig() {
  const live = process.env.PAYFAST_MODE === "live";
  const merchantId = process.env.PAYFAST_MERCHANT_ID ?? (live ? "" : SANDBOX.merchantId);
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY ?? (live ? "" : SANDBOX.merchantKey);
  if (!merchantId || !merchantKey) throw new Error("PayFast merchant credentials are not configured");
  return {
    live,
    merchantId,
    merchantKey,
    passphrase: process.env.PAYFAST_PASSPHRASE ?? "",
    action: live ? "https://www.payfast.co.za/eng/process" : "https://sandbox.payfast.co.za/eng/process",
    siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  };
}

/** PHP-style urlencode, which is what PayFast signs against. */
export function pfEncode(v: string) {
  return encodeURIComponent(v.trim())
    .replace(/%20/g, "+")
    .replace(/[!'()*~]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}

/** Signature over fields in the given order (order matters), skipping empty values. */
export function sign(fields: [string, string][], passphrase: string) {
  const parts = fields.filter(([, v]) => v !== "").map(([k, v]) => `${k}=${pfEncode(v)}`);
  if (passphrase) parts.push(`passphrase=${pfEncode(passphrase)}`);
  return createHash("md5").update(parts.join("&")).digest("hex");
}
